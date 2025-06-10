import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository, FindManyOptions } from 'typeorm';
import { User } from './entities/users.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersRepository {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async getUsers(page = 1, limit = 5): Promise<User[]> {
    const options: FindManyOptions<User> = {
      skip: (page - 1) * limit,
      take: limit,
      relations: ['orders'],
    };
    return this.userRepo.find(options);
  }

  async getUserById(id: number): Promise<User> {
    const user = await this.userRepo.findOne({
      where: { id },
      relations: ['orders'],
    });
    if (!user) throw new NotFoundException('Usuario no encontrado');
    return user;
  }

  async createUser(data: CreateUserDto): Promise<User> {
    const userExists = await this.userRepo.findOne({ where: { email: data.email } });
    if (userExists) {
      throw new Error('Email ya registrado');
    }
    const newUser = this.userRepo.create(data);
    return this.userRepo.save(newUser);
  }

  async updateUser(id: number, updatedData: Partial<CreateUserDto>): Promise<User> {
    const user = await this.getUserById(id);
    Object.assign(user, updatedData);
    return this.userRepo.save(user);
  }

  async deleteUser(id: number): Promise<void> {
    const result = await this.userRepo.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('Usuario no encontrado');
    }
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepo.findOne({ where: { email } });
  }
}


// import { Injectable } from "@nestjs/common";
// import { User } from "./entities/users.entity";


// @Injectable()
// export class UsersRepository {
// users: User[] = [
//   {
//     id: 1,
//     email: "john.doe@example.com",
//     name: "John Doe",
//     password: "secure123",
//     address: "123 Main St",
//     phone: "555-1234",
//     country: "USA",
//     city: "New York"
//   },
//   {
//     id: 2,
//     email: "jane.smith@example.com",
//     name: "Jane Smith",
//     password: "mypassword",
//     address: "456 Elm St",
//     phone: "555-5678",
//     country: "Canada",
//     city: "Toronto"
//   },
//   {
//     id: 3,
//     email: "maria.lopez@example.com",
//     name: "Maria Lopez",
//     password: "pass1234",
//     address: "789 Oak St",
//     phone: "555-9012",
//     country: "Argentina",
//     city: "Buenos Aires"
  
//   }
// ];
//  private idCounter = Math.max(...this.users.map(u => u.id), 0) + 1;

//   getUsers(page = 1, limit = 5): User[] {
//     const start = (page - 1) * limit;
//     return this.users.slice(start, start + limit);
//   }

//   getUserById(id: number): User | undefined {
//     return this.users.find((user) => user.id === id);
//   }

//   createUser(user: Omit<User, 'id'>): number {
//     const newUser: User = {  id: this.idCounter++, ...user};
//     this.users.push(newUser);
//     return newUser.id;
//   }

//   updateUser(id: number, updatedData: Partial<Omit<User, 'id'>>): number | null {
//     const index = this.users.findIndex((user) => user.id === id);
//     if (index === -1) return null;
//     this.users[index] = { ...this.users[index], ...updatedData };
//     return id;
//   }

//   deleteUser(id: number): number | null {
//     const index = this.users.findIndex((user) => user.id === id);
//     if (index === -1) return null;
//     this.users.splice(index, 1);
//     return id;
//   }

//   findByEmail(email: string): User | undefined {
//     return this.users.find((user) => user.email === email);
//   }
// }
