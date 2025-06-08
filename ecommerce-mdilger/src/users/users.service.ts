import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { User } from './entities/users.entity';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {
  console.log('UsersRepository instance:', this.usersRepository);
  }

  getUsers(page: number, limit: number): Omit<User, 'password'>[] {
    const users = this.usersRepository.getUsers(page, limit);
    return users.map(({ password, ...rest }) => rest);
  }

  getUserById(id: number): Omit<User, 'password'> | undefined {
    const user = this.usersRepository.getUserById(id);
    if (!user) return undefined;
    const { password, ...rest } = user;
    return rest;
  }

  createUser(user: Omit<User, 'id'>): number {
    return this.usersRepository.createUser(user);
  }

  updateUser(id: number, data: Partial<Omit<User, 'id'>>): number | null {
    return this.usersRepository.updateUser(id, data);
  }

  deleteUser(id: number): number | null {
    return this.usersRepository.deleteUser(id);
  }

  findByEmail(email: string): User | undefined {
    return this.usersRepository.findByEmail(email);
  }
}
