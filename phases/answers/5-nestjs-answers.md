# Фаза 5 — NestJS: решения и подсказки

1) Guard (JWT) — подсказка:

```ts
import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
@Injectable()
export class JwtGuard implements CanActivate {
  canActivate(ctx: ExecutionContext) {
    const req = ctx.switchToHttp().getRequest();
    const auth = req.headers['authorization'];
    // проверить токен и вернуть true/false
    return Boolean(auth);
  }
}
```

2) Interceptor (логирование времени):

```ts
import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { tap } from 'rxjs/operators';

@Injectable()
export class TimingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler) {
    const now = Date.now();
    return next.handle().pipe(tap(() => console.log(`Elapsed ${Date.now() - now}ms`)));
  }
}
```

3) Prisma/TypeORM — совет: инкапсулируйте провайдер доступа к БД и регистрируйте как `Global` модуль.
