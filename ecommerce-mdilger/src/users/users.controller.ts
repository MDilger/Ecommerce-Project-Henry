import { Controller, Get, Query, UseGuards} from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard } from 'src/auth/auth.guard';
import { User } from './entities/users.entity';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from '../decorators/roles.decorator';
import { Role } from 'src/roles/roles.enum';
import { ApiBearerAuth, ApiQuery } from '@nestjs/swagger';


@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
  
  @ApiBearerAuth()
  @Get()
  @Roles(Role.Admin) 
  @UseGuards(AuthGuard, RolesGuard)
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 5 })
  getUsers(@Query('page') page = '1', @Query('limit') limit = '5'): Promise<User[]> {
    return this.usersService.getUsers(+page, +limit);
  }

  // @Get(':id')
  // getUserById(@Param('id', ParseUUIDPipe) id: string): Promise<User> {
  //   return this.usersService.getUserById(id);
  // }

  // @Post()
  // createUser(@Body() user: CreateUserDto): Promise<User> {
  //   return this.usersService.createUser(user);
  // }

  // @Put(':id')
  // updateUser(@Param('id', ParseUUIDPipe) id: string, @Body() data: Partial<CreateUserDto>): Promise<User> {
  //   return this.usersService.updateUser(id, data);
  // }

  // @Delete(':id')
  // async deleteUser(@Param('id', ParseUUIDPipe) id: string): Promise<{ message: string }> {
  //   await this.usersService.deleteUser(id);
  //   return { message: 'Usuario eliminado correctamente' };
  // }
}
