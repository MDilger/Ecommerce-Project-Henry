import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { Observable } from 'rxjs';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}
  canActivate(context: ExecutionContext): boolean | Promise<boolean>| Observable<boolean> {

    const req:  Request = context.switchToHttp().getRequest();
    const auth = req.headers.authorization;

    if (!auth) return false;

    const token = auth.split(' ')[1];

    if(!token) return false;

try {
    const secret = process.env.JWT_SECRET;
    const playload = this.jwtService.verify(token, {secret});

   
    playload.exp = new Date(playload.exp*1000);
    playload.iat = new Date(playload.iat*1000);
    
    return true;
    } catch (error) {
    return false;
  }
}
  }
