import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module.js';
import { UserEmailConfigurationModule } from '../user-email-configuration/user-email-configuration.module.js';
import { OutreachController } from './outreach.controller.js';
import { OutreachAiService } from './outreach-ai.service.js';
import { OutreachService } from './outreach.service.js';

@Module({
  imports: [PrismaModule, UserEmailConfigurationModule],
  controllers: [OutreachController],
  providers: [OutreachService, OutreachAiService],
  exports: [OutreachService],
})
export class OutreachModule {}
