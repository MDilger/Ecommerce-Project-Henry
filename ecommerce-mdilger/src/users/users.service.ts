import {ForbiddenException, Injectable, NotFoundException} from '@nestjs/common';
import { User } from './entities/users.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';


@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async getUsers(page = 1, limit = 5): Promise<User[]> {
    const skip = (page - 1) * limit;
    return this.userRepo.find({
      skip,
      take: limit,
      relations: ['orders'],
    });
  }

   async findOne(id: string, requester: { id: string; isAdmin: boolean }): Promise<User> {
  if (!requester.isAdmin && requester.id !== id) {
    throw new ForbiddenException('No tiene permiso para ver este usuario');
  }

  const user = await this.userRepo.findOne({
    where: { id },
    relations: ['orders'],
  });

  if (!user) throw new NotFoundException('Usuario no encontrado');

  return user;
}
}