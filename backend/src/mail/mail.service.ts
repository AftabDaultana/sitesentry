import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private transporter: nodemailer.Transporter;

  constructor(private configService: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: this.configService.get<string>('SMTP_HOST'),
      port: this.configService.get<number>('SMTP_PORT'),
      secure: false,
      auth: {
        user: this.configService.get<string>('SMTP_USER'),
        pass: this.configService.get<string>('SMTP_PASS'),
      },
    });
  }

  async sendMail(to: string, subject: string, text: string, html?: string) {
    try {
      const from = this.configService.get<string>('SMTP_FROM');

      const info = await this.transporter.sendMail({
        from,
        to,
        subject,
        text,
        html,
      });

      return info;
    } catch (error) {
      console.error('Failed to send mail', error);
      throw new InternalServerErrorException('Falied to send mail');
    }
  }

  async sendJoinRequestNotification(params: {
    ownerEmail: string;
    ownerName?: string | null;
    requesterName: string;
    requesterEmail: string;
    organizationName: string;
  }) {
    const {
      ownerEmail,
      ownerName,
      requesterName,
      requesterEmail,
      organizationName,
    } = params;

    const subject = `New Join Request for ${organizationName} — SiteSentry`;
    const greeting = ownerName ? `Hi ${ownerName},` : 'Hi,';

    const text = [
      greeting,
      '',
      `${requesterName} (${requesterEmail}) has requested to join your organization "${organizationName}" on SiteSentry.`,
      'Log in to your SiteSentry account to review and accept or reject this request.',
    ].join('\n');

    const html = `
    <p>${greeting}</p>
    <p>
      <strong>${requesterName}</strong> (${requesterEmail}) has requested to join your organization
      <strong>${organizationName}</strong> on SiteSentry.
    </p>
    <p>Log in to your SiteSentry account to review the request.</p>
  `;

    await this.transporter.sendMail({
      from: process.env.MAIL_FROM,
      to: ownerEmail,
      subject,
      text,
      html,
    });
  }
}
