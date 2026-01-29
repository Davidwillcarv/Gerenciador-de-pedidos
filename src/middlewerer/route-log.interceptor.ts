import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { RouteLogService } from './route-log.service';

@Injectable()
export class RouteLogInterceptor implements NestInterceptor {
  constructor(private readonly logService: RouteLogService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();
    const { method, originalUrl, body } = req;

    return next.handle().pipe(
      tap(() => {
        this.logService.log(method, originalUrl, body);
      }),
    );
  }
}
