import { Body, Controller, Get, HttpStatus, Post, Res } from '@nestjs/common';
import { Response } from 'express';
import { AuthService } from '../application/auth.service';
import { Public } from './decorators/public-route.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('signin')
  async signIn(@Body() body: { jwt: string }, @Res() res: Response) {
    await this.authService.signIn(body.jwt);
    return res.status(HttpStatus.OK).json();
  }
}
