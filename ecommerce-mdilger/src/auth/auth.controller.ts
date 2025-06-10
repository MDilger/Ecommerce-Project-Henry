import { Controller, Post, Body } from '@nestjs/common';
import { UsersService } from '../users/users.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly usersService: UsersService) {}

  @Post('signin')
  async signin(@Body() body: { email: string; password: string }) {
    const { email, password } = body;
    if (!email || !password) return 'Email and password are required';

    const user = await this.usersService.findByEmail(email);
    if (!user || user.password !== password) {
      return 'Email o password incorrectos';
    }

    return 'Login exitoso';
  }
}