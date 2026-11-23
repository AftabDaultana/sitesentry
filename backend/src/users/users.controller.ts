import {
  Controller,
  Body,
  HttpCode,
  HttpStatus,
  Req,
  Res,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { UsersService } from './users.service.js';
import type { Request, Response } from 'express';
import { VerifyOtpDto } from '../auth/dto/verify-otp.dto.js';
import { ResendOtpDto } from './dto/resend-otp.dto.js';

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

    const result = await this.usersService.verifyEmail(
      verifyEmailToken,
      verifyOtpDto.otp,
    );

    const isProduction = process.env.NODE_ENV === 'production';

    res.clearCookie('verify_email_token', {
      httpOnly: true,
      secure: isProduction,
      sameSite: 'lax',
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
        sameSite: 'lax',
      });
    }

    const { message, verifyEmailToken } = await this.usersService.resednOtp(
      resendOtpDto.email,
    );

    res.cookie('veify_email_token', verifyEmailToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: 'lax',
    });

    return { message };
  }
}
