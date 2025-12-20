import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  private readonly users = [
    {
      id: '123',
      name: 'John Doe',
    },
  ];
  getUserProfile(userId: string) {
    return this.users.find((user) => user.id === userId);
  }
}
