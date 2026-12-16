import {
  Injectable,
  BadRequestException,
  NotFoundException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import nodemailer, { type Transporter } from 'nodemailer';
import { decryptSmtpSecret } from '../common/utils/smtp-crypto.util.js';

export interface ActiveEmailSender {
  id: string;
  userId: string;
  fromName: string | null;
  fromEmail: string;
  replyToEmail: string | null;
  dailySendLimit: number;
  transporter: Transporter;
}

@Injectable()
export class EmailTransporterService {
  private readonly logger = new Logger(EmailTransporterService.name);

  constructor(private readonly prisma: PrismaService) {}

  async createTransporterForUser(userId: string): Promise<ActiveEmailSender> {
    const config = await this.prisma.userEmailConfiguration.findUnique({
      where: { userId },
    });

    if (!config) {
      throw new NotFoundException(
        'User email configuration not found. Please save SMTP settings first.',
      );
    }

    if (!config.encryptedSecret) {
      throw new BadRequestException(
        'SMTP secret is missing for this email configuration.',
      );
    }

    let password: string;
    try {
      password = decryptSmtpSecret(config.encryptedSecret);
    } catch (error) {
      this.logger.error(
        `Failed to decrypt SMTP secret for user ${userId}: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
      throw new BadRequestException(
        'Stored SMTP secret could not be decrypted. Please re-save your SMTP settings.',
      );
    }

    const transporter = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      auth: {
        user: config.username,
        pass: password,
      },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });

    return {
      id: config.id,
      userId: config.userId,
      fromName: config.fromName,
      fromEmail: config.fromEmail,
      replyToEmail: config.replyToEmail,
      dailySendLimit: config.dailySendLimit,
      transporter,
    };
  }

  async withTransporter<T>(
    userId: string,
    fn: (sender: ActiveEmailSender) => Promise<T>,
  ): Promise<T> {
    const sender = await this.createTransporterForUser(userId);
    try {
      return await fn(sender);
    } finally {
      sender.transporter.close();
    }
  }

  async verifyConfiguration(userId: string): Promise<{
    verified: boolean;
    verifiedAt: Date | null;
    message: string;
  }> {
    try {
      const verifiedAt = await this.withTransporter(
        userId,
        async ({ transporter }) => {
          await transporter.verify();
          return new Date();
        },
      );

      await this.prisma.userEmailConfiguration.update({
        where: { userId },
        data: {
          isVerified: true,
          lastVerifiedAt: verifiedAt,
        },
      });

      return {
        verified: true,
        verifiedAt,
        message: 'SMTP connection verified successfully.',
      };
    } catch (error) {
      await this.prisma.userEmailConfiguration.updateMany({
        where: { userId },
        data: {
          isVerified: false,
          lastVerifiedAt: null,
        },
      });

      const message =
        error instanceof Error ? error.message : 'SMTP verification failed.';
      this.logger.warn(
        `SMTP verification failed for user ${userId}: ${message}`,
      );

      return {
        verified: false,
        verifiedAt: null,
        message,
      };
    }
  }
}
