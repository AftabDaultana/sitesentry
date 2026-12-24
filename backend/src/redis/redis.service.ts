import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Redis } from 'ioredis';

@Injectable()
export class RedisService extends Redis implements OnModuleDestroy {
  constructor(configService: ConfigService) {
    const url = configService.get<string>('REDIS_URL');

    const options = url
      ? (() => {
          const u = new URL(url);
          return {
            host: u.hostname,
            port: Number(u.port) || 6379,
            username: u.username ? decodeURIComponent(u.username) : undefined,
            password: u.password ? decodeURIComponent(u.password) : undefined,
            tls: u.protocol === 'rediss:' ? {} : undefined,
            maxRetriesPerRequest: 2,
            connectTimeout: 5000,
          };
        })()
      : {
          host: configService.get<string>('REDIS_HOST') || 'localhost',
          port: Number(configService.get('REDIS_PORT')) || 6379,
          maxRetriesPerRequest: 2,
          connectTimeout: 5000,
        };

    super(options);
  }

  onModuleDestroy() {
    this.disconnect();
  }
}
