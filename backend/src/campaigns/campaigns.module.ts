import { Module } from '@nestjs/common';
import { ListingsModule } from '../listings/listings.module.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { CampaignsController } from './campaigns.controller.js';
import { CampaignsService } from './campaigns.service.js';
import { DISCOVERY_PROVIDER } from './discovery.tokens.js';
import { SearxngDiscoveryProvider } from './providers/searxng-discovery.provider.js';

@Module({
  imports: [PrismaModule, ListingsModule],
  controllers: [CampaignsController],
  providers: [
    CampaignsService,
    SearxngDiscoveryProvider,
    {
      provide: DISCOVERY_PROVIDER,
      useExisting: SearxngDiscoveryProvider,
    },
  ],
  exports: [CampaignsService],
})
export class CampaignsModule {}
