import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { PrismaModule } from '../../prisma/prisma.module'; // perbaiki path ini
import { BcryptModule } from '../bcrypt/bcrypt.module';

@Module({
  imports: [
    PrismaModule,
    BcryptModule,
  ],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}