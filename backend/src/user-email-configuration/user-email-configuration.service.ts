import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { UpsertUserEmailConfigurationDto } from './dto/upsert-user-email-configuration.js';
import { encryptSmtpSecret } from '../common/utils/smtp-crypto.util.js';

export interface SanitizedUserEmailConfiguration {
  id: string;
  userId: string;
  fromName: string | null;
  fromEmail: string;
  replyToEmail: string | null;
  host: string;
  port: number;
  secure: boolean;
  username: string;
  hasSecret: boolean;
  isVerified: boolean;
  lastVerifiedAt: Date | null;
  dailySendLimit: number;
  createdAt: Date;
  updatedAt: Date;
}

@Injectable()
export class UserEmailConfigurationService {
  constructor(private readonly prisma: PrismaService) {}

  private sanitize(record: {
    id: string;
    userId: string;
    fromName: string | null;
    fromEmail: string;
    replyToEmail: string | null;
    host: string;
    port: number;
    secure: boolean;
    username: string;
    encryptedSecret: string;
    isVerified: boolean;
    lastVerifiedAt: Date | null;
    dailySendLimit: number;
    createdAt: Date;
    updatedAt: Date;
  }): SanitizedUserEmailConfiguration {
    return {
      id: record.id,
      userId: record.userId,
      fromName: record.fromName,
      fromEmail: record.fromEmail,
      replyToEmail: record.replyToEmail,
      host: record.host,
      port: record.port,
      secure: record.secure,
      username: record.username,
      hasSecret: Boolean(record.encryptedSecret),
      isVerified: record.isVerified,
      lastVerifiedAt: record.lastVerifiedAt,
      dailySendLimit: record.dailySendLimit,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    };
  }

  async findByUserId(
    userId: string,
  ): Promise<SanitizedUserEmailConfiguration | null> {
    const config = await this.prisma.userEmailConfiguration.findUnique({
      where: { userId },
    });

    return config ? this.sanitize(config) : null;
  }

  async upsert(
    userId: string,
    dto: UpsertUserEmailConfigurationDto,
  ): Promise<SanitizedUserEmailConfiguration> {
    const existing = await this.prisma.userEmailConfiguration.findUnique({
      where: { userId },
    });

    const trimmedSecret = dto.secret?.trim();

    if (!existing && !trimmedSecret) {
      throw new BadRequestException(
        'SMTP password/secret is required when creating email configuration.',
      );
    }

    const host = dto.host.trim();
    const username = dto.username.trim();
    const fromEmail = dto.fromEmail.trim().toLowerCase();
    const replyToEmail = dto.replyToEmail?.trim().toLowerCase() || null;
    const fromName = dto.fromName?.trim() || null;
    const secure = dto.secure ?? dto.port === 465;

    const encryptedSecret = trimmedSecret
      ? encryptSmtpSecret(trimmedSecret)
      : existing!.encryptedSecret;

    const connectionChanged =
      !existing ||
      existing.host !== host ||
      existing.port !== dto.port ||
      existing.secure !== secure ||
      existing.username !== username ||
      Boolean(trimmedSecret);

    const saved = await this.prisma.userEmailConfiguration.upsert({
      where: { userId },
      create: {
        userId,
        fromName,
        fromEmail,
        replyToEmail,
        host,
        port: dto.port,
        secure,
        username,
        encryptedSecret,
        isVerified: false,
        dailySendLimit: dto.dailySendLimit ?? 30,
      },
      update: {
        fromName,
        fromEmail,
        replyToEmail,
        host,
        port: dto.port,
        secure,
        username,
        encryptedSecret,
        ...(connectionChanged
          ? { isVerified: false, lastVerifiedAt: null }
          : {}),
        ...(dto.dailySendLimit !== undefined
          ? { dailySendLimit: dto.dailySendLimit }
          : {}),
      },
    });

    return this.sanitize(saved);
  }

  async remove(userId: string): Promise<{ deleted: true }> {
    const existing = await this.prisma.userEmailConfiguration.findUnique({
      where: { userId },
      select: { id: true },
    });

    if (!existing) {
      throw new NotFoundException('User email configuration not found');
    }

    await this.prisma.userEmailConfiguration.delete({
      where: { userId },
    });

    return { deleted: true };
  }
}
