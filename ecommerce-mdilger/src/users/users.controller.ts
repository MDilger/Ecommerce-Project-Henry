import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { AuthGuard } from '../auth/auth.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  create(@Body() dto: CreateUserDto) {
    const id = this.usersService.createUser(dto);
    return { id };
  }

  @UseGuards(AuthGuard)
  @Get()
  findAll(@Query('page') page = '1', @Query('limit') limit = '5') {
    return this.usersService.getUsers(Number(page), Number(limit));
  }

  @UseGuards(AuthGuard)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.getUserById(Number(id));
  }

  @UseGuards(AuthGuard)
  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    const updated = this.usersService.updateUser(Number(id), dto);
    return { id: updated };
  }

  @UseGuards(AuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    const deleted = this.usersService.deleteUser(Number(id));
    return { id: deleted };
  }
}