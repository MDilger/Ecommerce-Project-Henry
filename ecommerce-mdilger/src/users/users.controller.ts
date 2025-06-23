import { Controller, Get, Param, ParseUUIDPipe, Query, Req, UseGuards} from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard } from 'src/auth/auth.guard';
import { User } from './entities/users.entity';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from '../decorators/roles.decorator';
import { Role } from 'src/roles/roles.enum';
import { ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { Request } from 'express';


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
  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Get(':id')
  getOne(
  @Param('id', ParseUUIDPipe) id: string,
  @Req() req: Request) {
  const { user } = req as Request & { user: { id: string; isAdmin: boolean } };
    return this.usersService.findOne(id, user);
  }
}
