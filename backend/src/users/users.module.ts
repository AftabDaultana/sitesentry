import { forwardRef, Module } from '@nestjs/common';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';
import { JwtModule } from '@nestjs/jwt';
import { AuthModule } from '../auth/auth.module.js';
import { CloudinaryModule } from '../cloudinary/cloudinary.module.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [
    JwtModule.register({}),
    forwardRef(() => AuthModule),
    CloudinaryModule,
    PrismaModule,
  ],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
