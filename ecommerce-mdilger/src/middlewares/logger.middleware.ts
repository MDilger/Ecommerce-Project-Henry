import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const date = (): string  => new Date().toLocaleString();
     res.on('finish', () => {
    console.log(`[${req.method}] ${req.originalUrl}  -Status: ${res.statusCode} - ${date()}`);
     });

    next();
  }
}
