import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { OutreachDraftStatus, Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { EmailTransporterService } from '../user-email-configuration/email-transporter.service.js';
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

  async generateDrafts(userId: string, dto: GenerateOutreachDraftsDto) {
    const listings = await this.prisma.discoveredListing.findMany({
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
    });

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { name: true },
    });

    const drafts = [];
    const errors: Array<{ listingId: string; reason: string }> = [];

    for (const listingId of dto.listingIds) {
      const listing = listings.find((item) => item.id === listingId);
      if (!listing) {
        errors.push({ listingId, reason: 'Listing not found.' });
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

    if (existing.status === OutreachDraftStatus.SENT) {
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
      select: { id: true },
    });

    if (!existing) {
      throw new NotFoundException('Outreach draft not found.');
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
      (d) => d.status !== OutreachDraftStatus.SENT,
    );
    if (sendableDrafts.length === 0) {
      throw new BadRequestException(
        'All selected drafts have already been sent.',
      );
    }

    const startOfDayUtc = new Date();
    startOfDayUtc.setUTCHours(0, 0, 0, 0);

    const sentTodayCount = await this.prisma.outreachDraft.count({
      where: {
        userId,
        status: OutreachDraftStatus.SENT,
        sentAt: { gte: startOfDayUtc },
      },
    });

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
}
