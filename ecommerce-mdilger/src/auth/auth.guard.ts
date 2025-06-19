import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Observable } from 'rxjs';
import { Role } from 'src/roles/roles.enum';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}
  canActivate(context: ExecutionContext): boolean | Promise<boolean>| Observable<boolean> {

    const req = context.switchToHttp().getRequest();
    const auth = req.headers.authorization;

    if (!auth) return false;

    const token = auth.split(' ')[1];

    if(!token) return false;
    
    const secret = process.env.JWT_SECRET;


  try {
    
    const playload = this.jwtService.verify(token, {secret});
    if(playload.isAdmin) {
      playload.roles = [Role.Admin];
    }else{
      playload.roles=[Role.User];
    }
   
    playload.exp = new Date(playload.exp*1000);
    playload.iat = new Date(playload.iat*1000);
    req.playload= playload;

    return true;
    } catch (error) {
    return false;
  }
}
  }
