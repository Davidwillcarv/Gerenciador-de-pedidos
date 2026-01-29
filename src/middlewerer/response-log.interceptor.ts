import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';
import { MiddlewererService } from './middlewerer.service';

@Injectable()
export class ResponseLogInterceptor implements NestInterceptor {
  constructor(private readonly middlewererService: MiddlewererService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const { method, originalUrl: path } = request;
    const start = Date.now();

    return next.handle().pipe(
      tap(async (responseBody) => {
        const duration = `${Date.now() - start}ms`;
        await this.middlewererService.createLog({
          method,
          path,
          statusCode: context.switchToHttp().getResponse().statusCode,
          duration,
          route: path,
          body: JSON.stringify(responseBody),
        });
      }),
    );
  }
}
