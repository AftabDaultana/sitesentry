import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module.js';
import { EnrichmentService } from './enrichment.service.js';
import { ListingsController } from './listings.controller.js';
import { ListingsService } from './listings.service.js';
import { LighthouseAuditService } from './lighthouse-audit.service.js';
import { PlaywrightAuditService } from './playwright-audit.service.js';

@Module({
  imports: [PrismaModule],
  controllers: [ListingsController],
  providers: [
    ListingsService,
    EnrichmentService,
    LighthouseAuditService,
    PlaywrightAuditService,
  ],
  exports: [
    ListingsService,
    EnrichmentService,
    LighthouseAuditService,
    PlaywrightAuditService,
  ],
})
export class ListingsModule {}
