import {
  Injectable,
  ConflictException,
  InternalServerErrorException,
  UnauthorizedException,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { RedisService } from '../redis/redis.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import { MailService } from '../mail/mail.service.js';
import { ForgotPasswordDto } from './dto/forgot-password.dto.js';
import { ResetPasswordDto } from './dto/reset-password.dto.js';
import { generateOtp } from '../common/utils/otp.util.js';
import {
  CloudinaryService,
  type UploadableImageFile,
} from '../cloudinary/cloudinary.service.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly redisService: RedisService,
    private readonly mailService: MailService,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  private async generateTokens(
    userId: string,
    email: string,
    familyId: string,
  ) {
    const payload = { sub: userId, email };
    const accessSecret = this.configService.get<string>(
      'JWT_ACCESS_SECRET',
    ) as string;
    const refreshSecret = this.configService.get<string>(
      'JWT_REFRESH_SECRET',
    ) as string;
    const accessExpiresIn =
      this.configService.get<string>('JWT_ACCESS_EXPIRATION') || '15m';
    const refreshExpiresIn =
      this.configService.get<string>('JWT_REFRESH_EXPIRATION') || '7d';

    const accessToken = await this.jwtService.signAsync(payload, {
      secret: accessSecret,
      expiresIn: accessExpiresIn as any,
    });

    const refreshToken = await this.jwtService.signAsync(
      { ...payload, familyId },
      {
        secret: refreshSecret,
        expiresIn: refreshExpiresIn as any,
      },
    );

    const tokenHash = crypto
      .createHash('sha256')
      .update(refreshToken)
      .digest('hex');

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await this.prisma.refreshToken.create({
      data: {
        userId,
        tokenHash,
        familyId,
        expiresAt,
      },
    });

    return { accessToken, refreshToken };
  }

  async issueSessionTokens(userId: string, email: string) {
    const familyId = crypto.randomUUID();
    return this.generateTokens(userId, email, familyId);
  }

  async refreshTokens(incomingRefreshToken: string) {
    let payload: any;
    try {
      payload = await this.jwtService.verifyAsync(incomingRefreshToken, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
      });
    } catch (error) {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }

    const tokenHash = crypto
      .createHash('sha256')
      .update(incomingRefreshToken)
      .digest('hex');
    const storedToken = await this.prisma.refreshToken.findUnique({
      where: { tokenHash },
    });

    if (!storedToken) {
      throw new UnauthorizedException('Token not found');
    }

    if (storedToken.revokedAt) {
      await this.prisma.refreshToken.updateMany({
        where: { familyId: storedToken.familyId },
        data: { revokedAt: new Date() },
      });

      throw new UnauthorizedException(
        'Token reuse detected. All sessions revoked.',
      );
    }

    await this.prisma.refreshToken.update({
      where: { id: storedToken.id },
      data: { revokedAt: new Date() },
    });

    const user = await this.prisma.user.findUnique({
      where: { id: storedToken.userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return this.generateTokens(user.id, user.email, storedToken.familyId);
  }

  async register(registerDto: RegisterDto, file?: UploadableImageFile) {
    const { email, password, name, organizationName } = registerDto;

    const existingUser = await this.prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    let avatarUrl: string | undefined;
    if (file) {
      const uploadResult = await this.cloudinaryService.uploadImage(file);
      avatarUrl = uploadResult.secure_url;
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const orgName =
      organizationName ||
      (name ? `${name}'s Organization` : 'Personal Organzation');

    const baseSlug = orgName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const uniqueSuffix =
      Date.now().toString(36) + Math.random().toString(36).substring(2, 6);

    const slug = `${baseSlug}-${uniqueSuffix}`;

    try {
      const user = await this.prisma.$transaction(async (tx) => {
        const newUser = await tx.user.create({
          data: {
            email,
            passwordHash,
            name,
            avatarUrl,
          },
        });

        const newOrg = await tx.organization.create({
          data: {
            name: orgName,
            slug,
          },
        });

        await tx.organizationMember.create({
          data: {
            organizationId: newOrg.id,
            userId: newUser.id,
            role: 'OWNER',
          },
        });

        return newUser;
      });

      const otp = generateOtp();

      await this.redisService.set(`verify:otp:${email}`, otp, 'EX', 300);

      await this.mailService.sendMail(
        email,
        'SiteSentry - Verify Your Email',
        `Your email verification code is: ${otp}. This code expires in 5 minutes.`,
        `<p>Your email verification code is: <strong>${otp}</strong></p><p>This code expires in 5 minutes.</p>`,
      );

      const verifyEmailToken = await this.jwtService.signAsync(
        { email, purpose: 'email_verification' },
        {
          secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
          expiresIn: '5m',
        },
      );

      const { passwordHash: _, ...safeUser } = user;
      return {
        user: safeUser,
        verifyEmailToken,
        message:
          'Registration successful. Please verify your email with the OTP sent.',
      };
    } catch (error) {
      if (error instanceof ConflictException) {
        throw error;
      }
      throw new InternalServerErrorException(
        'An error occured during registeration',
      );
    }
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    const user = await this.prisma.user.findUnique({ where: { email } });

    if (!user) {
      throw new NotFoundException('User does not exist');
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (user.status !== 'ACTIVE') {
      throw new ForbiddenException(
        'Your account is inactive. Please verify your email or contact an administrator.',
      );
    }

    const familyId = crypto.randomUUID();
    const tokns = await this.generateTokens(user.id, user.email, familyId);

    const { passwordHash: _, ...safeUser } = user;
    return {
      ...tokns,
      user: safeUser,
    };
  }

  async logout(accessToken: string, refreshToken: string) {
    if (accessToken) {
      try {
        const decoded = this.jwtService.decode(accessToken) as { exp: number };

        if (decoded && decoded.exp) {
          const currentTime = Math.floor(Date.now() / 1000);
          const ttl = decoded.exp - currentTime;

          if (ttl > 0) {
            await this.redisService.set(
              `blacklist:access:${accessToken}`,
              'true',
              'EX',
              ttl,
            );
          }
        }
      } catch (e) {}
    }

    if (refreshToken) {
      const tokenHash = crypto
        .createHash('sha256')
        .update(refreshToken)
        .digest('hex');

      await this.prisma.refreshToken.updateMany({
        where: {
          tokenHash,
          revokedAt: null,
        },
        data: {
          revokedAt: new Date(),
        },
      });
    }

    return { message: 'Logged out successfully' };
  }

  async forgotPassword(forgotPasswordDto: ForgotPasswordDto) {
    const { email } = forgotPasswordDto;

    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    const genericResponse = {
      message: 'If the email exists, an OTP has been sent.',
    };

    if (!user) {
      return genericResponse;
    }

    const otp = generateOtp();

    await this.redisService.set(`reset:otp:${email}`, otp, 'EX', 180);

    await this.mailService.sendMail(
      email,
      'SiteSentry - Password Reset Code.',
      `Your password reset code is: ${otp}. This code expires in 3 minutes.`,
      `<p>Your password reset code is: <strong>${otp}</strong></p><p>This code expires in 3 minutes.</p>`,
    );

    return genericResponse;
  }

  async verifyOtp(email: string, otp: string) {
    const storedOtp = await this.redisService.get(`reset:otp:${email}`);

    if (!storedOtp || storedOtp !== otp) {
      throw new UnauthorizedException('Invalid or expired OTP');
    }

    await this.redisService.del(`reset:otp:${email}`);

    const payload = { email, purpose: 'password_reset' };

    const resetPasswordToken = await this.jwtService.signAsync(payload, {
      secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
      expiresIn: '3m',
    });

    return { resetPasswordToken };
  }

  async resetPassword(
    resetPasswordToken: string,
    resetPasswordDto: ResetPasswordDto,
  ) {
    const { password, confirmPassword } = resetPasswordDto;

    if (password !== confirmPassword) {
      throw new BadRequestException(
        'Password and confirm password fields must match',
      );
    }

    let payload;

    try {
      payload = await this.jwtService.verifyAsync(resetPasswordToken, {
        secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
      });
    } catch (error) {
      throw new UnauthorizedException('invalid or expired reset token');
    }

    if (payload.purpose !== 'password_reset') {
      throw new UnauthorizedException('Invalid token purpose');
    }

    const email = payload.email;

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    await this.prisma.$transaction(async (tx) => {
      const user = await tx.user.update({
        where: { email },
        data: { passwordHash },
      });

      await tx.refreshToken.updateMany({
        where: { userId: user.id },
        data: { revokedAt: new Date() },
      });
    });

    return { message: 'Password reset successfully. Please login' };
  }
}
