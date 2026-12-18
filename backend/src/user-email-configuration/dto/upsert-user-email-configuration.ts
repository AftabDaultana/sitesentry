import {
  IsBoolean,
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpsertUserEmailConfigurationDto {
  @ApiProperty({ example: 'Aftab Doultana', required: false })
  @IsOptional()
  @IsString()
  @MaxLength(120, { message: 'From name must be at most 120 characters' })
  fromName?: string;

  @ApiProperty({ example: 'outreach@example.com' })
  @IsEmail({}, { message: 'Invalid from email address' })
  @IsNotEmpty()
  @MaxLength(255)
  fromEmail: string;

  @ApiProperty({ example: 'replies@example.com', required: false })
  @IsOptional()
  @IsEmail({}, { message: 'Invalid reply-to email address' })
  @MaxLength(255)
  replyToEmail?: string;

  @ApiProperty({ example: 'smtp.hostinger.com' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  host: string;

  @ApiProperty({ example: 587 })
  @IsInt({ message: 'Port must be an integer' })
  @Min(1, { message: 'Port must be at least 1' })
  @Max(65535, { message: 'Port must be at most 65535' })
  port: number;

  @ApiProperty({ example: false, required: false })
  @IsOptional()
  @IsBoolean({ message: 'Secure must be a boolean' })
  secure?: boolean;

  @ApiProperty({ example: 'outreach@example.com' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  username: string;

  @ApiProperty({ example: 'StrongSmtpPassword123!', required: false })
  @IsOptional()
  @IsString()
  @MaxLength(500, { message: 'SMTP secret must be at most 500 characters' })
  secret?: string;

  @ApiProperty({ example: 'imap.hostinger.com', required: false })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  imapHost?: string | null;

  @ApiProperty({ example: 993, required: false })
  @IsOptional()
  @IsInt({ message: 'IMAP port must be an integer' })
  @Min(1, { message: 'IMAP port must be at least 1' })
  @Max(65535, { message: 'IMAP port must be at most 65535' })
  imapPort?: number | null;

  @ApiProperty({ example: true, required: false })
  @IsOptional()
  @IsBoolean({ message: 'IMAP secure must be a boolean' })
  imapSecure?: boolean;

  @ApiProperty({ example: 30, required: false })
  @IsOptional()
  @IsInt({ message: 'Daily send limit must be an integer' })
  @Min(1, { message: 'Daily send limit must be at least 1' })
  @Max(500, { message: 'Daily send limit must be at most 500' })
  dailySendLimit?: number;
}
