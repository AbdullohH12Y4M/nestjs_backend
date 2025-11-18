import { Controller, Get, Post, Body, Patch, Param, Delete, UsePipes, ValidationPipe } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthDto } from './dto/auth.dto';

import formatValidation from 'src/helper/validation-formats';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post()
  @UsePipes(new ValidationPipe({ exceptionFactory: formatValidation }))

  async auth(@Body() authDto: AuthDto) {
    return await this.authService.auth(authDto);
}
}

