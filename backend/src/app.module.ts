import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { AuthModule } from './auth/auth.module.js';
import { RedisModule } from './redis/redis.module.js';
import { MailModule } from './mail/mail.module.js';
import { CampaignsModule } from './campaigns/campaigns.module.js';
import { UsersModule } from './users/users.module.js';
import { CloudinaryModule } from './cloudinary/cloudinary.module.js';
import { OrganizationsModule } from './organizations/organizations.module.js';
import { ListingsModule } from './listings/listings.module.js';
import { UserEmailConfigurationModule } from './user-email-configuration/user-email-configuration.module.js';
import { OutreachModule } from './outreach/outreach.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    PrismaModule,
    RedisModule,
    AuthModule,
    MailModule,
    CampaignsModule,
    UsersModule,
    CloudinaryModule,
    OrganizationsModule,
    ListingsModule,
    UserEmailConfigurationModule,
    OutreachModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
