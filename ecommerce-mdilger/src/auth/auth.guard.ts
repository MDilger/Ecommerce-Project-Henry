import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers['authorization'];

    if (!authHeader || !authHeader.startsWith('Basic ')) {
      return false;
    }

    const base64 = authHeader.replace('Basic ', '');
    const [email, password] = base64.split(':');

    return Boolean(email && password);
  }
}
