import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class AppService {
  constructor(private readonly jwtService: JwtService) {}
  login(credentials: { username: string; password: string }) {
    // For demo:Hardcoded User, replace with DB logic in production

    if (
      credentials.username === 'admin' &&
      credentials.password === 'password'
    ) {
      const payload = {
        sub: '123',
        username: credentials.username,
        role: 'admin',
      };

      const token = this.jwtService.sign(payload);

      return { token };
    }

    throw new RpcException({
      statusCode: 401,
      message: 'Invalid Credentials',
    });
  }

  async validateToken(token: string) {
    try {
      const decoded = this.jwtService.verify(token);

      return { valid: true, userId: decoded.sub, role: decoded.role };
    } catch {
      return { valid: true, userId: null, role: null };
    }
  }
}
