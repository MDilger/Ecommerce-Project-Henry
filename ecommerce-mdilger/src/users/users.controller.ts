import { Controller, Get, Post, Put, Delete, Param, Body, Query, NotFoundException, ParseUUIDPipe, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard } from 'src/auth/auth.guard';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './entities/users.entity';


@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @UseGuards(AuthGuard)
  getUsers(@Query('page') page = '1', @Query('limit') limit = '5'): Promise<User[]> {
    return this.usersService.getUsers(+page, +limit);
  }

  @Get(':id')
  getUserById(@Param('id', ParseUUIDPipe) id: string): Promise<User> {
    return this.usersService.getUserById(id);
  }

  // @Post()
  // createUser(@Body() user: CreateUserDto): Promise<User> {
  //   return this.usersService.createUser(user);
  // }

  @Put(':id')
  updateUser(@Param('id', ParseUUIDPipe) id: string, @Body() data: Partial<CreateUserDto>): Promise<User> {
    return this.usersService.updateUser(id, data);
  }

  @Delete(':id')
  async deleteUser(@Param('id', ParseUUIDPipe) id: string): Promise<{ message: string }> {
    await this.usersService.deleteUser(id);
    return { message: 'Usuario eliminado correctamente' };
  }
}
