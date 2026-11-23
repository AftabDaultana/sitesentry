import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service.js';
import { JwtService } from '@nestjs/jwt';
import { RedisService } from '../redis/redis.service.js';
import { generateOtp } from '../common/utils/otp.util.js';
import { MailService } from '../mail/mail.service.js';

@Injectable()
export class UsersService {
  constructor(
    private readonly configService: ConfigService,
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly redisService: RedisService,
    private readonly mailService: MailService,
  ) {}

  async verifyEmail(verifyEmailToken: string, otp: string) {
    let payload: { email?: string; purpose?: string };

    try {
      payload = await this.jwtService.verifyAsync(verifyEmailToken, {
        secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
      });
    } catch (error) {
      throw new UnauthorizedException(
        'Verification session expired. Please request a new OTP.',
      );
    }

    if (payload.purpose !== 'email_verification' || !payload.email) {
      throw new UnauthorizedException('Invalid verification token');
    }

    const email = payload.email;
    const storedOtp = await this.redisService.get(`verify:otp:${email}`);

    if (!storedOtp || storedOtp !== otp) {
      throw new UnauthorizedException('Invalid or expired OTP');
    }

    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    await this.redisService.del(`verify:otp:${email}`);

    const updatedUser = await this.prisma.user.update({
      where: { email },
      data: {
        isEmailVerified: true,
        status: 'ACTIVE',
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        status: true,
        isEmailVerified: true,
        updatedAt: true,
      },
    });

    return {
      message: 'Email verified Successfully. Your account is now actives',
      user: updatedUser,
    };
  }

  async resednOtp(email: string) {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (user.isEmailVerified) {
      throw new BadRequestException('User email is already verified');
    }

    const otpKey = `verify:otp:${email}`;
    const otpExists = await this.redisService.get(otpKey);

    if (otpExists) {
      await this.redisService.del(otpKey);
    }

    const otp = generateOtp();
    await this.redisService.set(otpKey, otp, 'EX', 300);

    await this.mailService.sendMail(
      email,
      'SiteSentry - Verify Your Email',
      `Your new email verification code is: ${otp}. This code expires in 5 minutes.`,
      `<p>Your new email verification code is: <strong>${otp}</strong></p><p>This code expires in 5 minutes.</p>`,
    );

    const verifyEmailToken = await this.jwtService.signAsync(
      { email, puspose: 'email_verification' },
      {
        secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
        expiresIn: '5m',
      },
    );

    return {
      message: 'A new OTP verification code has been sent to you email.',
      verifyEmailToken,
    };
  }
}
