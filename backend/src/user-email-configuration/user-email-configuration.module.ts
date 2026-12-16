import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module.js';
import { EmailTransporterService } from './email-transporter.service.js';
import { UserEmailConfigurationController } from './user-email-configuration.controller.js';
import { UserEmailConfigurationService } from './user-email-configuration.service.js';

@Module({
  imports: [PrismaModule],
  controllers: [UserEmailConfigurationController],
  providers: [UserEmailConfigurationService, EmailTransporterService],
  exports: [UserEmailConfigurationService, EmailTransporterService],
})
export class UserEmailConfigurationModule {}
