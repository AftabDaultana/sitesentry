import {
  Controller,
  Body,
  HttpCode,
  HttpStatus,
  Req,
  Res,
  Post,
  UnauthorizedException,
  Get,
  UseGuards,
  Param,
  Patch,
  UseInterceptors,
  BadRequestException,
  UploadedFile,
} from '@nestjs/common';
import {
  ApiBody,
  ApiConsumes,
  ApiCookieAuth,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { UsersService } from './users.service.js';
import type { Request, Response } from 'express';
import { VerifyOtpDto } from '../auth/dto/verify-otp.dto.js';
import { ResendOtpDto } from './dto/resend-otp.dto.js';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../common/decorators/roles.decorator.js';
import { FileInterceptor } from '@nestjs/platform-express';
import multer from 'multer';
import { UpdateProfileDto } from './dto/update-profile.dto.js';
import { UploadableImageFile } from '../cloudinary/cloudinary.service.js';
import { ChangePasswordDto } from './dto/change-password.dto.js';
import { Query } from '@nestjs/common';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('verify-otp')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Verify user email with OTP using verification token cookie',
  })
  async verifyEmail(
    @Body() verifyOtpDto: VerifyOtpDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const verifyEmailToken = req.cookies?.verify_email_token;

    if (!verifyEmailToken) {
      throw new UnauthorizedException(
        'Verification session expired. Please request a new OTP',
      );
    }

    const { accessToken, refreshToken, ...result } =
      await this.usersService.verifyEmail(verifyEmailToken, verifyOtpDto.otp);

    const isProduction = process.env.NODE_ENV === 'production';

    res.cookie('access_token', accessToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? 'none' : 'lax',
      maxAge: 15 * 60 * 1000,
    });

    res.cookie('refresh_token', refreshToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? 'none' : 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.clearCookie('verify_email_token', {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? 'none' : 'lax',
    });

    return result;
  }

  @Post('resend-otp')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Resend email verification OTP and refresh verification cookie',
  })
  async resendOtp(
    @Body() resendOtpDto: ResendOtpDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const isProduction = process.env.NODE_ENV === 'production';

    if (req.cookies?.verify_email_token) {
      res.clearCookie('verify_email_token', {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? 'none' : 'lax',
      });
    }

    const { message, verifyEmailToken } = await this.usersService.resednOtp(
      resendOtpDto.email,
    );

    res.cookie('verify_email_token', verifyEmailToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? 'none' : 'lax',
      maxAge: 5 * 60 * 1000,
    });

    return { message };
  }

  @Get('profile')
  @UseGuards(AuthGuard('jwt'))
  @ApiCookieAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get the full profile of the authenticated user' })
  async getProfile(@Req() req: Request) {
    const jwtUser = req.user as { id: string; sub: string } | undefined;
    const userId = jwtUser?.id ?? jwtUser?.sub;

    if (!userId) {
      throw new UnauthorizedException('Invalid user session');
    }

    return this.usersService.getProfile(userId);
  }

  @Patch('profile')
  @UseGuards(AuthGuard('jwt'))
  @ApiCookieAuth()
  @HttpCode(HttpStatus.OK)
  @UseInterceptors(
    FileInterceptor('avatar', {
      storage: multer.memoryStorage(),
      limits: { fileSize: 5 * 1024 * 1024 },
      fileFilter: (_req, file, cb) => {
        if (!file.mimetype.startsWith('image/')) {
          return cb(
            new BadRequestException('Only image files are allowed'),
            false,
          );
        }
        cb(null, true);
      },
    }),
  )
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        name: { type: 'string', example: 'John Doe' },
        avatar: { type: 'string', format: 'binary' },
      },
    },
  })
  @ApiOperation({
    summary: 'Update the authenticated user profile name and/or avatar',
  })
  async updateProfile(
    @Req() req: Request,
    @Body() updateProfileDto: UpdateProfileDto,
    @UploadedFile() file: UploadableImageFile | undefined,
  ) {
    const jwtUser = req.user as { id?: string; sub?: string } | undefined;
    const userId = jwtUser?.id ?? jwtUser?.sub;

    if (!userId) {
      throw new UnauthorizedException('Invalid user session');
    }

    return this.usersService.updateProfile(userId, updateProfileDto, file);
  }

  @Get('users')
  @UseGuards(AuthGuard('jwt'))
  @Roles('ADMIN')
  @ApiCookieAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get all users (Admin only)',
  })
  async getAllUsers(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const parsedPage = page ? Number.parseInt(page, 10) : undefined;
    const parsedLimit = limit ? Number.parseInt(limit, 10) : undefined;
    return this.usersService.getAllUsers(parsedPage, parsedLimit);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  @Roles('ADMIN')
  @ApiCookieAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get a single user by ID (Admin only)',
  })
  async getUserById(@Param('id') id: string) {
    return this.usersService.getUserById(id);
  }

  @Patch('change-password')
  @UseGuards(AuthGuard('jwt'))
  @ApiCookieAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Change password for the authenticated user.',
  })
  async changePassword(
    @Req() req: Request,
    @Body() changePasswordDto: ChangePasswordDto,
  ) {
    const jwtUser = req.user as { id?: string; sub?: string } | undefined;
    const userId = jwtUser?.id ?? jwtUser?.sub;

    if (!userId) {
      throw new UnauthorizedException('Invalid user session');
    }

    return this.usersService.changePassword(userId, changePasswordDto);
  }

  @Patch(':id/status')
  @UseGuards(AuthGuard('jwt'))
  @Roles('ADMIN')
  @ApiCookieAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update user status by ID (Admin only)' })
  async updateUserStatus(@Param('id') id: string) {
    return this.usersService.updateUserStatus(id);
  }
}
