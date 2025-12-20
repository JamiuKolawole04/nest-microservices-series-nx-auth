import { Body, Controller, Inject, Post } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

@Controller('auth')
export class AuthController {
  constructor(
    @Inject('AUTH_SERVICE') private readonly authClient: ClientProxy
  ) {}
  @Post('login')
  async login(@Body() body: { username: string; password: string }) {
    return this.authClient.send('auth-login', body);
  }
}
