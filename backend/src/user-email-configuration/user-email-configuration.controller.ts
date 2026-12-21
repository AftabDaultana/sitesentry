import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Patch,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { UpsertUserEmailConfigurationDto } from './dto/upsert-user-email-configuration.js';
import { EmailTransporterService } from './email-transporter.service.js';
import { UserEmailConfigurationService } from './user-email-configuration.service.js';
import { UpdateImapConfigDto } from './dto/update-imap-config.dto.js';

interface AuthenticatedRequest {
  user: {
    id: string;
  };
}

@ApiTags('User Email Configuration')
@ApiBearerAuth()
@Controller('user-email-configuration')
@UseGuards(AuthGuard('jwt'))
export class UserEmailConfigurationController {
  constructor(
    private readonly configService: UserEmailConfigurationService,
    private readonly transporterService: EmailTransporterService,
  ) {}

  @Get()
  @ApiOperation({
    summary: 'Get current user SMTP email configuration (secret omitted)',
  })
  @ApiResponse({
    status: 200,
    description: 'Current user email configuration or null if not configured.',
  })
  findMine(@Req() req: AuthenticatedRequest) {
    return this.configService.findByUserId(req.user.id);
  }

  @Put()
  @ApiOperation({
    summary: 'Create or update current user SMTP email configuration',
  })
  @ApiBody({ type: UpsertUserEmailConfigurationDto })
  @ApiResponse({
    status: 200,
    description: 'User email configuration saved successfully.',
  })
  upsertMine(
    @Req() req: AuthenticatedRequest,
    @Body() dto: UpsertUserEmailConfigurationDto,
  ) {
    return this.configService.upsert(req.user.id, dto);
  }

  @Post('verify')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Verify SMTP connection using temporary Nodemailer transporter',
  })
  @ApiResponse({
    status: 200,
    description: 'SMTP verification result returned.',
  })
  verifyMine(@Req() req: AuthenticatedRequest) {
    return this.transporterService.verifyConfiguration(req.user.id);
  }

  @Delete()
  @ApiOperation({
    summary: 'Delete current user SMTP email configuration',
  })
  @ApiResponse({
    status: 200,
    description: 'User email configuration deleted successfully.',
  })
  removeMine(@Req() req: AuthenticatedRequest) {
    return this.configService.remove(req.user.id);
  }

  @Patch('imap')
  @ApiOperation({
    summary: 'Update IMAP reply-polling settings for current user',
  })
  @ApiBody({ type: UpdateImapConfigDto })
  @ApiResponse({
    status: 200,
    description: 'IMAP configuration updated successfully.',
  })
  updateImap(
    @Req() req: AuthenticatedRequest,
    @Body() dto: UpdateImapConfigDto,
  ) {
    return this.configService.updateImap(req.user.id, dto);
  }
}
