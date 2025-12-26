import { Body, Controller, Post } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('register')
  async register(
    @Body() body: { email: string; fullName: string; password: string },
  ) {
    return await this.usersService.register(
      body.email,
      body.fullName,
      body.password,
    );
  }

  @Post('login')
  async login(@Body() body: { email: string; password: string }) {
    return await this.usersService.login(body.email, body.password);
  }
}
