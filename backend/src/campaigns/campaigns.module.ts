import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CampaignsController } from './campaigns.controller.js';
import { CampaignsService } from './campaigns.service.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { SearxngDiscoveryProvider } from './providers/searxng-discovery.provider.js';
import { DISCOVERY_PROVIDER } from './discovery.tokens.js';

@Module({
  imports: [ConfigModule, PrismaModule],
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
