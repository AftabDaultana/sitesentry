import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
  BadRequestException,
  forwardRef,
  Inject,
  InternalServerErrorException,
  ForbiddenException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service.js';
import { JwtService } from '@nestjs/jwt';
import { RedisService } from '../redis/redis.service.js';
import { generateOtp } from '../common/utils/otp.util.js';
import { MailService } from '../mail/mail.service.js';
import { AuthService } from '../auth/auth.service.js';
import {
  CloudinaryService,
  type UploadableImageFile,
} from '../cloudinary/cloudinary.service.js';
import { UpdateProfileDto } from './dto/update-profile.dto.js';
import { ChangePasswordDto } from './dto/change-password.dto.js';
import bcrypt from 'bcryptjs';
import { UserStatus } from '../generated/prisma/index.js';
import {
  getPaginationParams,
  buildPaginatedResponse,
} from '../common/utils/pagination.util.js';

@Injectable()
export class UsersService {
  constructor(
    @Inject(forwardRef(() => AuthService))
    private readonly authService: AuthService,
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly mailService: MailService,
    private readonly redisService: RedisService,
    private readonly configService: ConfigService,
    private readonly cloudinaryService: CloudinaryService,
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

    const tokens = await this.authService.issueSessionTokens(
      updatedUser.id,
      updatedUser.email,
    );

    return {
      message: 'Email verified Successfully. Your account is now active',
      user: updatedUser,
      ...tokens,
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
      { email, purpose: 'email_verification' },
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

  async getProfile(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        avatarUrl: true,
        role: true,
        status: true,
        isEmailVerified: true,
        createdAt: true,
        updatedAt: true,
        memberships: {
          orderBy: { createdAt: 'asc' },
          select: {
            role: true,
            createdAt: true,
            organization: {
              select: {
                id: true,
                name: true,
                slug: true,
                createdAt: true,
                updatedAt: true,
              },
            },
          },
        },
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return { user };
  }

  async getAllUsers(page?: number, limit?: number) {
    const {
      skip,
      take,
      page: currentPage,
      limit: perPage,
    } = getPaginationParams({ page, limit });

    const [users, total] = await Promise.all([
      this.prisma.user.findMany({
        skip,
        take,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          email: true,
          name: true,
          avatarUrl: true,
          role: true,
          status: true,
          isEmailVerified: true,
          createdAt: true,
        },
      }),
      this.prisma.user.count(),
    ]);

    return buildPaginatedResponse('users', users, total, currentPage, perPage);
  }

  async getUserById(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        avatarUrl: true,
        role: true,
        status: true,
        isEmailVerified: true,
        createdAt: true,
        updatedAt: true,
        memberships: {
          orderBy: { createdAt: 'asc' },
          select: {
            role: true,
            createdAt: true,
            organization: {
              select: {
                id: true,
                name: true,
                slug: true,
                createdAt: true,
                updatedAt: true,
              },
            },
          },
        },
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return { user };
  }

  async updateProfile(
    userId: string,
    updateProfileDto: UpdateProfileDto,
    file?: UploadableImageFile,
  ) {
    const existingUser = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true },
    });

    if (!existingUser) {
      throw new NotFoundException('User not found');
    }

    const data: { name?: string; avatarUrl?: string } = {};

    if (updateProfileDto.name !== undefined) {
      data.name = updateProfileDto.name.trim();
    }

    if (file) {
      const uploadResult = await this.cloudinaryService.uploadImage(file);
      data.avatarUrl = uploadResult.secure_url;
    }

    const updatedUser = await this.prisma.user.update({
      where: { id: userId },
      data,
      select: {
        id: true,
        email: true,
        name: true,
        avatarUrl: true,
        role: true,
        status: true,
        isEmailVerified: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return {
      message: 'User profile updated successfully.',
      updatedUser,
    };
  }

  async changePassword(userId: string, changePasswordDto: ChangePasswordDto) {
    const { currentPassword, newPassword, confirmNewPassword } =
      changePasswordDto;

    if (newPassword !== confirmNewPassword) {
      throw new BadRequestException(
        'New password and confirm new password do not match',
      );
    }

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        passwordHash: true,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const isCurrentPasswordValid = await bcrypt.compare(
      currentPassword,
      user.passwordHash,
    );

    if (!isCurrentPasswordValid) {
      throw new UnauthorizedException('Current password is incorrect');
    }

    if (newPassword === currentPassword) {
      throw new BadRequestException(
        'Current password and new password should not match.',
      );
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(newPassword, salt);

    await this.prisma.user.update({
      where: { id: userId },
      data: { passwordHash },
    });

    try {
      await this.mailService.sendMail(
        user.email,
        'SiteSentry - Account Password Updated',
        `Your account password has beeen updated successfully. If you have not changed your password, Please reset you password.`,
        `<p>Your account password has beeen updated successfully.<br />If you have not changed your password, Please reset you password.</p>`,
      );
    } catch (error) {
      console.error('Failed to send change password email to user', error);
    }

    return {
      message: 'Password updated cuccessfully.',
    };
  }

  async updateUserStatus(userId: string) {
    const existingUser = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        status: true,
        email: true,
        role: true,
      },
    });

    if (!existingUser) {
      throw new NotFoundException('User not found');
    }

    if (existingUser.role === 'ADMIN') {
      throw new ForbiddenException('Admin user status cannot be updated.');
    }

    let status: UserStatus;

    if (existingUser.status === 'ACTIVE') {
      status = 'INACTIVE';
    } else if (existingUser.status === 'INACTIVE') {
      status = 'ACTIVE';
    }

    const updatedUser = await this.prisma.$transaction(async (tx) => {
      const user = await tx.user.update({
        where: { id: userId },
        data: { status },
        select: {
          id: true,
          name: true,
          email: true,
          status: true,
          isEmailVerified: true,
          createdAt: true,
          updatedAt: true,
        },
      });

      if (user.status === 'INACTIVE') {
        await tx.refreshToken.updateMany({
          where: { userId, revokedAt: null },
          data: { revokedAt: new Date() },
        });
      }

      return user;
    });

    const formattedStatus =
      updatedUser.status.charAt(0).toUpperCase() +
      updatedUser.status.slice(1).toLowerCase();

    try {
      if (updatedUser.status === 'INACTIVE') {
        await this.mailService.sendMail(
          updatedUser.email,
          'SiteSentry - Account Suspended',
          `Your account status has been updated to ${formattedStatus}. Please contact system admin if you have any concerns about account deactivation.`,
          `<p>Your account status has been updated to ${formattedStatus}. Please contact system admin if you have any concerns about account deactivation.</p>`,
        );
      } else {
        await this.mailService.sendMail(
          updatedUser.email,
          'SiteSentry - Account Reactivated',
          `Your account status has been updated to ${formattedStatus}. Enjoy using SiteSentry services.`,
          `<p>Your account status has been updated to ${formattedStatus}. Enjoy using SiteSentry services.</p>`,
        );
      }
    } catch (error) {
      console.error('Failed to send update user status email to user', error);
    }

    return {
      message: 'User status updated successfully.',
      user: updatedUser,
    };
  }
}
