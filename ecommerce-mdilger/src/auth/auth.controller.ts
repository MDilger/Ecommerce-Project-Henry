import { Controller, Post, Body, UseInterceptors } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { CreateUserDto, LoginDto } from 'src/users/dto/create-user.dto';
import { User } from 'src/users/entities/users.entity';
import { AuthService } from './auth.service';
import { ExcludePasswordInterceptor } from 'src/interceptors/exclude-password.interceptor';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signin')
  signin(@Body() credentials: LoginDto) {
  return this.authService.signin(credentials);
    }

  @Post('signup')
  @UseInterceptors(ExcludePasswordInterceptor)
    createUser(@Body() user: CreateUserDto): Promise<User> {
      return this.authService.createUser(user);
    }
}