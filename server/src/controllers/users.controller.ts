import { Controller, Post, Body, HttpCode, HttpStatus, Get, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../services/users.service';
import { InstructorsService } from '../services/instructor.service';

@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly instructorsService: InstructorsService,
  ) {}

  @Post('signup')
  @HttpCode(HttpStatus.CREATED)
  async signup(@Body() body: { name: string; email: string; password: string; role: string; gender: string }) {
    const { name, email, password, role, gender } = body;
    return this.usersService.createUser(name, email, password, role, gender);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() body: { email: string; password: string }) {
    const user = await this.usersService.validateUser(body.email, body.password);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return { message: 'Login successful', user };
  }

  @Get('user-count')
  async getUserCount() {
    return this.usersService.getUserCount();
  }
}
