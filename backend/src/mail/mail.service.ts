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
}
