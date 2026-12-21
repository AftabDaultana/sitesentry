import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ImapFlow } from 'imapflow';
import { simpleParser } from 'mailparser';
import { OutreachDraftStatus, Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { EmailTransporterService } from '../user-email-configuration/email-transporter.service.js';
import { decryptSmtpSecret } from '../common/utils/smtp-crypto.util.js';
import { GenerateOutreachDraftsDto } from './dto/generate-outreach-drafts.dto.js';
import { UpdateOutreachDraftDto } from './dto/update-outreach-draft.dto.js';
import { OutreachAiService } from './outreach-ai.service.js';

@Injectable()
export class OutreachService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly outreachAiService: OutreachAiService,
    private readonly emailTransporterService: EmailTransporterService,
  ) {}

  private resolveRecipientEmail(listing: {
    email: string | null;
    rawPayload: Prisma.JsonValue;
  }): string | null {
    if (listing.email?.trim()) {
      return listing.email.trim().toLowerCase();
    }
    if (listing.rawPayload && typeof listing.rawPayload === 'object') {
      const payload = listing.rawPayload as Record<string, unknown>;
      if (typeof payload.email === 'string' && payload.email.trim()) {
        return payload.email.trim().toLowerCase();
      }
    }
    return null;
  }

  private normalizeMessageId(id?: string | null): string | null {
    if (!id) return null;
    const trimmed = id.trim();
    return trimmed ? trimmed.replace(/^<|>$/g, '') : null;
  }

  private async getSentTodayCount(userId: string): Promise<number> {
    const startOfDayUtc = new Date();
    startOfDayUtc.setUTCHours(0, 0, 0, 0);

    const [draftsSentToday, followUpsSentToday] = await Promise.all([
      this.prisma.outreachDraft.count({
        where: {
          userId,
          status: {
            in: [OutreachDraftStatus.SENT, OutreachDraftStatus.REPLIED],
          },
          sentAt: { gte: startOfDayUtc },
        },
      }),
      this.prisma.outreachFollowUp.count({
        where: {
          outreachDraft: { userId },
          status: OutreachDraftStatus.SENT,
          sentAt: { gte: startOfDayUtc },
        },
      }),
    ]);

    return draftsSentToday + followUpsSentToday;
  }

  async generateDrafts(userId: string, dto: GenerateOutreachDraftsDto) {
    const [listings, existingSentDrafts, user] = await Promise.all([
      this.prisma.discoveredListing.findMany({
        where: {
          id: { in: dto.listingIds },
        },
        select: {
          id: true,
          businessName: true,
          websiteUrl: true,
          normalizedDomain: true,
          sourceName: true,
          email: true,
          rating: true,
          reviewCount: true,
          rawPayload: true,
        },
      }),
      this.prisma.outreachDraft.findMany({
        where: {
          userId,
          discoveredListingId: { in: dto.listingIds },
          status: {
            in: [OutreachDraftStatus.SENT, OutreachDraftStatus.REPLIED],
          },
        },
        select: { discoveredListingId: true },
      }),
      this.prisma.user.findUnique({
        where: { id: userId },
        select: { name: true },
      }),
    ]);

    const alreadySentListingIds = new Set(
      existingSentDrafts.map((d) => d.discoveredListingId),
    );

    const drafts = [];
    const errors: Array<{ listingId: string; reason: string }> = [];

    for (const listingId of dto.listingIds) {
      const listing = listings.find((item) => item.id === listingId);
      if (!listing) {
        errors.push({ listingId, reason: 'Listing not found.' });
        continue;
      }

      if (alreadySentListingIds.has(listing.id)) {
        errors.push({
          listingId,
          reason: `Outreach email has already been sent for "${listing.businessName}". Use follow-up instead.`,
        });
        continue;
      }

      const recipientEmail = this.resolveRecipientEmail(listing);
      if (!recipientEmail) {
        errors.push({
          listingId,
          reason: `No recipient email found for "${listing.businessName}".`,
        });
        continue;
      }

      try {
        const pitch = await this.outreachAiService.generatePitchForListing({
          listing,
          senderName: user?.name,
          tone: dto.tone,
          customNote: dto.customNote,
        });

        const draft = await this.prisma.outreachDraft.upsert({
          where: {
            userId_discoveredListingId: {
              userId,
              discoveredListingId: listing.id,
            },
          },
          create: {
            userId,
            discoveredListingId: listing.id,
            recipientEmail,
            recipientName: listing.businessName,
            subject: pitch.subject,
            body: pitch.body,
            auditSummary:
              pitch.auditSummary as unknown as Prisma.InputJsonValue,
            status: OutreachDraftStatus.DRAFT,
          },
          update: {
            recipientEmail,
            recipientName: listing.businessName,
            subject: pitch.subject,
            body: pitch.body,
            auditSummary:
              pitch.auditSummary as unknown as Prisma.InputJsonValue,
            status: OutreachDraftStatus.DRAFT,
            errorMessage: null,
          },
          include: {
            discoveredListing: {
              select: {
                id: true,
                businessName: true,
                websiteUrl: true,
                normalizedDomain: true,
              },
            },
          },
        });

        drafts.push(draft);
      } catch (err) {
        errors.push({
          listingId,
          reason:
            err instanceof Error ? err.message : 'Failed to generate draft.',
        });
      }
    }

    return {
      generatedCount: drafts.length,
      drafts,
      errors,
    };
  }

  async findAll(userId: string, status?: OutreachDraftStatus) {
    return this.prisma.outreachDraft.findMany({
      where: {
        userId,
        ...(status ? { status } : {}),
      },
      orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
      include: {
        discoveredListing: {
          select: {
            id: true,
            businessName: true,
            websiteUrl: true,
            normalizedDomain: true,
          },
        },
        _count: {
          select: {
            followUps: true,
            replies: true,
          },
        },
      },
    });
  }

  async findOne(userId: string, id: string) {
    const draft = await this.prisma.outreachDraft.findFirst({
      where: { id, userId },
      include: {
        discoveredListing: {
          select: {
            id: true,
            businessName: true,
            websiteUrl: true,
            normalizedDomain: true,
          },
        },
        followUps: {
          orderBy: { stepNumber: 'asc' },
        },
        replies: {
          orderBy: { receivedAt: 'asc' },
        },
      },
    });

    if (!draft) {
      throw new NotFoundException('Outreach draft not found.');
    }

    return draft;
  }

  async updateDraft(userId: string, id: string, dto: UpdateOutreachDraftDto) {
    const existing = await this.prisma.outreachDraft.findFirst({
      where: { id, userId },
    });

    if (!existing) {
      throw new NotFoundException('Outreach draft not found.');
    }

    if (
      existing.status === OutreachDraftStatus.SENT ||
      existing.status === OutreachDraftStatus.REPLIED
    ) {
      throw new BadRequestException('Sent outreach drafts cannot be edited.');
    }

    return this.prisma.outreachDraft.update({
      where: { id },
      data: {
        ...(dto.recipientEmail !== undefined
          ? { recipientEmail: dto.recipientEmail.trim().toLowerCase() }
          : {}),
        ...(dto.recipientName !== undefined
          ? { recipientName: dto.recipientName.trim() || null }
          : {}),
        ...(dto.subject !== undefined ? { subject: dto.subject.trim() } : {}),
        ...(dto.body !== undefined ? { body: dto.body.trim() } : {}),
        ...(dto.status !== undefined ? { status: dto.status } : {}),
      },
    });
  }

  async removeDraft(userId: string, id: string) {
    const existing = await this.prisma.outreachDraft.findFirst({
      where: { id, userId },
      select: { id: true, status: true },
    });

    if (!existing) {
      throw new NotFoundException('Outreach draft not found.');
    }

    if (
      existing.status === OutreachDraftStatus.SENT ||
      existing.status === OutreachDraftStatus.REPLIED
    ) {
      throw new BadRequestException('Sent outreach drafts cannot be deleted.');
    }

    await this.prisma.outreachDraft.delete({ where: { id } });
    return { deleted: true };
  }

  async sendDrafts(userId: string, draftIds: string[]) {
    const drafts = await this.prisma.outreachDraft.findMany({
      where: {
        userId,
        id: { in: draftIds },
      },
    });

    if (drafts.length === 0) {
      throw new NotFoundException('No matching outreach drafts found.');
    }

    const sendableDrafts = drafts.filter(
      (d) =>
        d.status !== OutreachDraftStatus.SENT &&
        d.status !== OutreachDraftStatus.REPLIED,
    );
    if (sendableDrafts.length === 0) {
      throw new BadRequestException(
        'All selected drafts have already been sent.',
      );
    }

    const sentTodayCount = await this.getSentTodayCount(userId);

    const results: Array<{
      draftId: string;
      status: OutreachDraftStatus;
      messageId?: string;
      errorMessage?: string;
    }> = [];

    await this.emailTransporterService.withTransporter(
      userId,
      async (sender) => {
        if (sentTodayCount + sendableDrafts.length > sender.dailySendLimit) {
          throw new BadRequestException(
            `Daily send limit (${sender.dailySendLimit}) exceeded. Sent today: ${sentTodayCount}, requested: ${sendableDrafts.length}.`,
          );
        }

        const fromHeader = sender.fromName
          ? `"${sender.fromName.replace(/"/g, '')}" <${sender.fromEmail}>`
          : sender.fromEmail;

        for (const draft of sendableDrafts) {
          try {
            const info = await sender.transporter.sendMail({
              from: fromHeader,
              to: draft.recipientEmail,
              ...(sender.replyToEmail ? { replyTo: sender.replyToEmail } : {}),
              subject: draft.subject,
              text: draft.body,
            });

            const sentAt = new Date();
            await this.prisma.outreachDraft.update({
              where: { id: draft.id },
              data: {
                status: OutreachDraftStatus.SENT,
                sentAt,
                messageId: info.messageId ?? null,
                errorMessage: null,
              },
            });

            results.push({
              draftId: draft.id,
              status: OutreachDraftStatus.SENT,
              messageId: info.messageId,
            });
          } catch (err) {
            const message =
              err instanceof Error ? err.message : 'SMTP send failed.';

            await this.prisma.outreachDraft.update({
              where: { id: draft.id },
              data: {
                status: OutreachDraftStatus.FAILED,
                errorMessage: message,
              },
            });

            results.push({
              draftId: draft.id,
              status: OutreachDraftStatus.FAILED,
              errorMessage: message,
            });
          }
        }
      },
    );

    return {
      sentCount: results.filter((r) => r.status === OutreachDraftStatus.SENT)
        .length,
      failedCount: results.filter(
        (r) => r.status === OutreachDraftStatus.FAILED,
      ).length,
      results,
    };
  }

  async listFollowUps(userId: string, draftId: string) {
    const draft = await this.prisma.outreachDraft.findFirst({
      where: { id: draftId, userId },
      select: { id: true },
    });

    if (!draft) {
      throw new NotFoundException('Outreach draft not found.');
    }

    return this.prisma.outreachFollowUp.findMany({
      where: { outreachDraftId: draftId },
      orderBy: { stepNumber: 'asc' },
    });
  }

  async generateFollowUp(userId: string, draftId: string) {
    const [draft, user] = await Promise.all([
      this.prisma.outreachDraft.findFirst({
        where: { id: draftId, userId },
        include: {
          discoveredListing: {
            select: { businessName: true },
          },
          followUps: {
            orderBy: { stepNumber: 'desc' },
          },
          _count: {
            select: { replies: true },
          },
        },
      }),
      this.prisma.user.findUnique({
        where: { id: userId },
        select: { name: true },
      }),
    ]);

    if (!draft) {
      throw new NotFoundException('Outreach draft not found.');
    }

    if (
      draft.status === OutreachDraftStatus.REPLIED ||
      draft._count.replies > 0
    ) {
      throw new BadRequestException(
        'Cannot generate a follow-up for a lead that has already replied.',
      );
    }

    if (draft.status !== OutreachDraftStatus.SENT) {
      throw new BadRequestException(
        'Follow-ups can only be generated for SENT outreach drafts.',
      );
    }

    const existingUnsent = draft.followUps.find(
      (f) =>
        f.status === OutreachDraftStatus.DRAFT ||
        f.status === OutreachDraftStatus.FAILED,
    );

    const maxSentStep = draft.followUps
      .filter((f) => f.status === OutreachDraftStatus.SENT)
      .reduce((max, f) => Math.max(max, f.stepNumber), 0);

    const stepNumber = existingUnsent
      ? existingUnsent.stepNumber
      : maxSentStep + 1;

    const generated = await this.outreachAiService.generateFollowUpForDraft({
      businessName: draft.recipientName || draft.discoveredListing.businessName,
      originalSubject: draft.subject,
      originalBody: draft.body,
      auditSummary: draft.auditSummary,
      stepNumber,
      senderName: user?.name,
    });

    if (existingUnsent) {
      return this.prisma.outreachFollowUp.update({
        where: { id: existingUnsent.id },
        data: {
          subject: generated.subject,
          body: generated.body,
          status: OutreachDraftStatus.DRAFT,
          errorMessage: null,
        },
      });
    }

    return this.prisma.outreachFollowUp.create({
      data: {
        outreachDraftId: draft.id,
        stepNumber,
        subject: generated.subject,
        body: generated.body,
        status: OutreachDraftStatus.DRAFT,
      },
    });
  }

  async sendFollowUps(userId: string, followUpIds: string[]) {
    const followUps = await this.prisma.outreachFollowUp.findMany({
      where: {
        id: { in: followUpIds },
        outreachDraft: { userId },
      },
      include: {
        outreachDraft: {
          include: {
            _count: { select: { replies: true } },
          },
        },
      },
    });

    if (followUps.length === 0) {
      throw new NotFoundException('No matching follow-up drafts found.');
    }

    const sendableFollowUps = followUps.filter(
      (f) =>
        f.status !== OutreachDraftStatus.SENT &&
        f.outreachDraft.status === OutreachDraftStatus.SENT &&
        f.outreachDraft._count.replies === 0,
    );

    if (sendableFollowUps.length === 0) {
      throw new BadRequestException(
        'Selected follow-ups are already sent or their lead has already replied.',
      );
    }

    const sentTodayCount = await this.getSentTodayCount(userId);

    const results: Array<{
      followUpId: string;
      status: OutreachDraftStatus;
      messageId?: string;
      errorMessage?: string;
    }> = [];

    await this.emailTransporterService.withTransporter(
      userId,
      async (sender) => {
        if (sentTodayCount + sendableFollowUps.length > sender.dailySendLimit) {
          throw new BadRequestException(
            `Daily send limit (${sender.dailySendLimit}) exceeded. Sent today: ${sentTodayCount}, requested: ${sendableFollowUps.length}.`,
          );
        }

        const fromHeader = sender.fromName
          ? `"${sender.fromName.replace(/"/g, '')}" <${sender.fromEmail}>`
          : sender.fromEmail;

        for (const followUp of sendableFollowUps) {
          try {
            const info = await sender.transporter.sendMail({
              from: fromHeader,
              to: followUp.outreachDraft.recipientEmail,
              ...(sender.replyToEmail ? { replyTo: sender.replyToEmail } : {}),
              subject: followUp.subject,
              text: followUp.body,
              ...(followUp.outreachDraft.messageId
                ? {
                    inReplyTo: followUp.outreachDraft.messageId,
                    references: followUp.outreachDraft.messageId,
                  }
                : {}),
            });

            await this.prisma.outreachFollowUp.update({
              where: { id: followUp.id },
              data: {
                status: OutreachDraftStatus.SENT,
                sentAt: new Date(),
                messageId: info.messageId ?? null,
                errorMessage: null,
              },
            });

            results.push({
              followUpId: followUp.id,
              status: OutreachDraftStatus.SENT,
              messageId: info.messageId,
            });
          } catch (err) {
            const message =
              err instanceof Error ? err.message : 'SMTP send failed.';

            await this.prisma.outreachFollowUp.update({
              where: { id: followUp.id },
              data: {
                status: OutreachDraftStatus.FAILED,
                errorMessage: message,
              },
            });

            results.push({
              followUpId: followUp.id,
              status: OutreachDraftStatus.FAILED,
              errorMessage: message,
            });
          }
        }
      },
    );

    return {
      sentCount: results.filter((r) => r.status === OutreachDraftStatus.SENT)
        .length,
      failedCount: results.filter(
        (r) => r.status === OutreachDraftStatus.FAILED,
      ).length,
      results,
    };
  }

  async syncReplies(userId: string) {
    const config = await this.prisma.userEmailConfiguration.findUnique({
      where: { userId },
    });

    if (!config || !config.imapHost || !config.imapPort) {
      throw new BadRequestException(
        'IMAP is not configured. Please add imapHost and imapPort in your email configuration.',
      );
    }

    const trackedDrafts = await this.prisma.outreachDraft.findMany({
      where: {
        userId,
        status: {
          in: [OutreachDraftStatus.SENT, OutreachDraftStatus.REPLIED],
        },
      },
      select: {
        id: true,
        recipientEmail: true,
        messageId: true,
        repliedAt: true,
        followUps: {
          select: { messageId: true },
        },
      },
    });

    const syncedAt = new Date();

    if (trackedDrafts.length === 0) {
      await this.prisma.userEmailConfiguration.update({
        where: { userId },
        data: { lastReplySyncAt: syncedAt },
      });

      return {
        syncedCount: 0,
        matchedDraftIds: [],
        repliedDraftIds: [],
        lastReplySyncAt: syncedAt.toISOString(),
      };
    }

    const draftByMessageId = new Map<string, string>();
    const draftByRecipientEmail = new Map<string, string>();

    for (const draft of trackedDrafts) {
      const mainId = this.normalizeMessageId(draft.messageId);
      if (mainId) draftByMessageId.set(mainId, draft.id);
      for (const followUp of draft.followUps) {
        const fId = this.normalizeMessageId(followUp.messageId);
        if (fId) draftByMessageId.set(fId, draft.id);
      }
      draftByRecipientEmail.set(draft.recipientEmail.toLowerCase(), draft.id);
    }

    const sinceDate = config.lastReplySyncAt
      ? new Date(config.lastReplySyncAt.getTime() - 24 * 60 * 60 * 1000)
      : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    const client = new ImapFlow({
      host: config.imapHost,
      port: config.imapPort,
      secure: config.imapSecure,
      auth: {
        user: config.username,
        pass: decryptSmtpSecret(config.encryptedSecret),
      },
      logger: false,
    });

    const matchedDraftIds = new Set<string>();
    let syncedCount = 0;

    await client.connect();
    try {
      const lock = await client.getMailboxLock('INBOX');
      try {
        const messages = client.fetch(
          { since: sinceDate },
          { source: true, internalDate: true },
        );

        for await (const msg of messages) {
          if (!msg.source) continue;
          const parsed = await simpleParser(msg.source);

          const rawMessageId = this.normalizeMessageId(parsed.messageId);
          if (!rawMessageId) continue;

          const fromEmail =
            parsed.from?.value?.[0]?.address?.trim().toLowerCase() ?? '';
          if (!fromEmail || fromEmail === config.fromEmail.toLowerCase()) {
            continue;
          }

          const inReplyTo = this.normalizeMessageId(parsed.inReplyTo);
          const rawRefs = Array.isArray(parsed.references)
            ? parsed.references
            : parsed.references
              ? parsed.references.split(/\s+/)
              : [];
          const references = rawRefs
            .map((r) => this.normalizeMessageId(r))
            .filter((r): r is string => Boolean(r));

          let matchedDraftId =
            (inReplyTo ? draftByMessageId.get(inReplyTo) : undefined) ??
            references
              .map((r) => draftByMessageId.get(r))
              .find((id): id is string => Boolean(id));

          if (!matchedDraftId) {
            matchedDraftId = draftByRecipientEmail.get(fromEmail);
          }

          if (!matchedDraftId) continue;

          const receivedAt =
            parsed.date ??
            (msg.internalDate ? new Date(msg.internalDate) : new Date());

          await this.prisma.outreachReply.upsert({
            where: { messageId: rawMessageId },
            create: {
              outreachDraftId: matchedDraftId,
              fromEmail,
              subject: parsed.subject ?? null,
              bodyText: (parsed.text ?? '').trim(),
              messageId: rawMessageId,
              inReplyTo: inReplyTo ?? null,
              receivedAt,
            },
            update: {},
          });

          await this.prisma.outreachDraft.update({
            where: { id: matchedDraftId },
            data: {
              status: OutreachDraftStatus.REPLIED,
              repliedAt: receivedAt,
            },
          });

          matchedDraftIds.add(matchedDraftId);
          syncedCount++;
        }
      } finally {
        lock.release();
      }
    } finally {
      await client.logout();
    }

    await this.prisma.userEmailConfiguration.update({
      where: { userId },
      data: { lastReplySyncAt: syncedAt },
    });

    const repliedDraftIds = Array.from(matchedDraftIds);

    return {
      syncedCount,
      matchedDraftIds: repliedDraftIds,
      repliedDraftIds,
      lastReplySyncAt: syncedAt.toISOString(),
    };
  }

  async listReplies(userId: string, draftId: string) {
    const draft = await this.prisma.outreachDraft.findFirst({
      where: { id: draftId, userId },
      select: { id: true },
    });

    if (!draft) {
      throw new NotFoundException('Outreach draft not found.');
    }

    return this.prisma.outreachReply.findMany({
      where: { outreachDraftId: draftId },
      orderBy: { receivedAt: 'asc' },
    });
  }

  async removeFollowUp(userId: string, followUpId: string) {
    const existing = await this.prisma.outreachFollowUp.findFirst({
      where: {
        id: followUpId,
        outreachDraft: { userId },
      },
    });
    if (!existing) {
      throw new NotFoundException('Follow-up draft not found.');
    }
    if (existing.status === OutreachDraftStatus.SENT) {
      throw new BadRequestException('Cannot delete a sent follow-up.');
    }

    await this.prisma.outreachFollowUp.delete({
      where: { id: followUpId },
    });

    return { deleted: true, id: followUpId };
  }
}
