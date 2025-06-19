import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { User } from './entities/users.entity';
import { CreateUserDto } from './dto/create-user.dto';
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

  // async getUserById(id: string): Promise<User> {
  //   const user = await this.userRepo.findOne({
  //     where: { id },
  //     relations: ['orders'],
  //   });

  //   if (!user){
  //    throw new NotFoundException('Usuario no encontrado');
  //   }  

  //   return user;
  // }

  // async createUser(user: CreateUserDto): Promise<User> {
  //   const userExists = await this.userRepo.findOne({
  //     where: { email: user.email },
  //   });

  //   if (userExists) {
  //     throw new BadRequestException("Usuario ya registrado");
  //   }

  //   const newUser = this.userRepo.create(user);
  //   return this.userRepo.save(newUser);
  // }

  // async updateUser(id: string, updatedData: Partial<CreateUserDto>): Promise<User> {
  //   const user = await this.getUserById(id);
  //   Object.assign(user, updatedData);
  //   return this.userRepo.save(user);
  // }

  // async deleteUser(id: string): Promise<void> {
  //   const result = await this.userRepo.delete(id);

  //   if (result.affected === 0) {
  //     throw new NotFoundException('Usuario no encontrado');
  //   }
  // }

  // async findByEmail(email: string): Promise<User | null> {
  //   return this.userRepo.findOne({ where: { email } });
  // }
}