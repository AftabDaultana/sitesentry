import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { OutreachDraftStatus } from '../generated/prisma/client.js';
import { GenerateOutreachDraftsDto } from './dto/generate-outreach-drafts.dto.js';
import { SendOutreachDraftsDto } from './dto/send-outreach-drafts.dto.js';
import { UpdateOutreachDraftDto } from './dto/update-outreach-draft.dto.js';
import { OutreachService } from './outreach.service.js';

interface AuthenticatedRequest {
  user: {
    id: string;
  };
}

@ApiTags('Outreach')
@ApiBearerAuth()
@Controller('outreach')
@UseGuards(AuthGuard('jwt'))
export class OutreachController {
  constructor(private readonly outreachService: OutreachService) {}

  @Post('drafts/generate')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Generate AI outreach email drafts for selected listings (max 15)',
  })
  @ApiBody({ type: GenerateOutreachDraftsDto })
  @ApiResponse({
    status: 200,
    description: 'Outreach drafts generated and persisted.',
  })
  generateDrafts(
    @Req() req: AuthenticatedRequest,
    @Body() dto: GenerateOutreachDraftsDto,
  ) {
    return this.outreachService.generateDrafts(req.user.id, dto);
  }

  @Get('drafts')
  @ApiOperation({
    summary: 'List all outreach drafts for the authenticated user',
  })
  @ApiQuery({
    name: 'status',
    required: false,
    enum: OutreachDraftStatus,
  })
  @ApiResponse({
    status: 200,
    description: 'List of user outreach drafts returned.',
  })
  findAll(
    @Req() req: AuthenticatedRequest,
    @Query('status') status?: OutreachDraftStatus,
  ) {
    return this.outreachService.findAll(req.user.id, status);
  }

  @Get('drafts/:id')
  @ApiOperation({
    summary: 'Get a single outreach draft by ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Outreach draft returned.',
  })
  findOne(
    @Req() req: AuthenticatedRequest,
    @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
  ) {
    return this.outreachService.findOne(req.user.id, id);
  }

  @Patch('drafts/:id')
  @ApiOperation({
    summary: 'Edit subject, body, recipient, or status of an outreach draft',
  })
  @ApiBody({ type: UpdateOutreachDraftDto })
  @ApiResponse({
    status: 200,
    description: 'Outreach draft updated.',
  })
  updateDraft(
    @Req() req: AuthenticatedRequest,
    @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
    @Body() dto: UpdateOutreachDraftDto,
  ) {
    return this.outreachService.updateDraft(req.user.id, id, dto);
  }

  @Delete('drafts/:id')
  @ApiOperation({
    summary: 'Delete an outreach draft',
  })
  @ApiResponse({
    status: 200,
    description: 'Outreach draft deleted.',
  })
  removeDraft(
    @Req() req: AuthenticatedRequest,
    @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
  ) {
    return this.outreachService.removeDraft(req.user.id, id);
  }

  @Post('drafts/send')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Send selected outreach drafts via user SMTP configuration',
  })
  @ApiBody({ type: SendOutreachDraftsDto })
  @ApiResponse({
    status: 200,
    description: 'Selected outreach drafts processed for SMTP delivery.',
  })
  sendDrafts(
    @Req() req: AuthenticatedRequest,
    @Body() dto: SendOutreachDraftsDto,
  ) {
    return this.outreachService.sendDrafts(req.user.id, dto.draftIds);
  }

  @Get('drafts/:id/follow-ups')
  @ApiOperation({
    summary: 'List follow-up emails for a sent outreach draft',
  })
  listFollowUps(
    @Req() req: AuthenticatedRequest,
    @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
  ) {
    return this.outreachService.listFollowUps(req.user.id, id);
  }

  @Post('drafts/:id/follow-ups/generate')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary:
      'Generate the next AI follow-up draft for a SENT non-replied outreach email',
  })
  generateFollowUp(
    @Req() req: AuthenticatedRequest,
    @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
  ) {
    return this.outreachService.generateFollowUp(req.user.id, id);
  }

  @Post('follow-ups/send')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Send selected follow-up emails via user SMTP configuration',
  })
  sendFollowUps(
    @Req() req: AuthenticatedRequest,
    @Body() dto: SendOutreachDraftsDto,
  ) {
    return this.outreachService.sendFollowUps(req.user.id, dto.draftIds);
  }

  @Post('replies/sync')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary:
      'Poll user IMAP inbox for lead replies and update outreach draft statuses',
  })
  syncReplies(@Req() req: AuthenticatedRequest) {
    return this.outreachService.syncReplies(req.user.id);
  }

  @Get('drafts/:id/replies')
  @ApiOperation({
    summary: 'List synced replies for a specific outreach draft',
  })
  listReplies(
    @Req() req: AuthenticatedRequest,
    @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
  ) {
    return this.outreachService.listReplies(req.user.id, id);
  }

  @Delete('follow-ups/:id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Delete a pending/draft follow-up email',
  })
  removeFollowUp(
    @Req() req: AuthenticatedRequest,
    @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
  ) {
    return this.outreachService.removeFollowUp(req.user.id, id);
  }
}
