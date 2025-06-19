import { Injectable } from '@nestjs/common';
import { CreateUserDto, LoginDto } from 'src/users/dto/create-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BadRequestException } from '@nestjs/common';
import { User } from 'src/users/entities/users.entity';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private readonly userRepo: Repository<User>,
        private readonly jwtService: JwtService,
      ) {}
      
      async createUser(user: CreateUserDto): Promise<User> {
        const userExists = await this.userRepo.findOne({
          where: { email: user.email },
        });
    
        if (userExists) {
          throw new BadRequestException("Usuario ya registrado");
        }

        const hashedPassword = await bcrypt.hash(user.password, 10);
    
        const newUser = this.userRepo.create({...user, password: hashedPassword});

        return this.userRepo.save(newUser);
      }
    
    async signin(credentials: LoginDto) {
    const user: User | null = await this.userRepo.findOneBy({ email: credentials.email });

    if (!user || !user.password) 
      throw new BadRequestException('Email o password incorrectos');
    

    const isValid = await bcrypt.compare(credentials.password, user.password);

    if (!isValid) 
      throw new BadRequestException('Credenciales incorrectas');
    
    const payload= {
        id: user.id,
        email: user.email,
        isAdmin: user.isAdmin,
    };
    const token= this.jwtService.sign(payload);

    return token;
  }
}

