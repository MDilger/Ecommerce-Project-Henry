import {Injectable} from '@nestjs/common';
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
}