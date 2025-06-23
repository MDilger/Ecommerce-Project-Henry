import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Observable } from 'rxjs';
import { Role } from 'src/roles/roles.enum';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}
  canActivate(context: ExecutionContext): boolean | Promise<boolean>| Observable<boolean> {

    const request = context.switchToHttp().getRequest();
    const auth = request.headers.authorization;

    if (!auth)  throw new UnauthorizedException('Falta el token de autorización');

    const token = auth.split(' ')[1];

    if (!token) {
      throw new UnauthorizedException('Token no proporcionado');
    }
    
    const secret = process.env.JWT_SECRET;


  try {
    
    const user = this.jwtService.verify(token, {secret});

    
    if(user.isAdmin) {
      user.roles = [Role.Admin];
    }else{
      user.roles=[Role.User];
    }
   
    user.exp = new Date(user.exp*1000);
    user.iat = new Date(user.iat*1000);
    request.user = user;
      console.log(user);
    return true;
    } catch (error) {
      console.log(error);
    throw new UnauthorizedException('Token inválido o expirado');
  }
}
  }


