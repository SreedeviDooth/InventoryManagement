import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { PaginatedResponseDto } from '../dto/pagination.dto';

@Injectable()
export class PaginationInterceptor<T>
  implements NestInterceptor<T[], PaginatedResponseDto<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<PaginatedResponseDto<T>> {
    const request = context.switchToHttp().getRequest();
    const { page = 1, limit = 20 } = request.query;

    return next.handle().pipe(
      map(([data, total]) => {
        const totalPages = Math.ceil(total / limit);
        const hasNext = page < totalPages;
        const hasPrev = page > 1;

        return {
          data,
          pagination: {
            page: parseInt(page),
            limit: parseInt(limit),
            total,
            totalPages,
            hasNext,
            hasPrev,
          },
        };
      }),
    );
  }
}




