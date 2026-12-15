import { type CanActivate, type ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import type { AuthenticatedRequest } from '../../common/auth/authenticated-request.js';
import { IS_PUBLIC } from '../../common/auth/public.decorator.js';
import { AppError } from '../../common/errors/app-error.js';

const BEARER = /^Bearer (.+)$/;

/**
 * Registered as a global guard: a route is protected unless it says `@Public()`.
 * Forgetting an annotation closes access instead of opening it.
 */
@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly jwt: JwtService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean | undefined>(IS_PUBLIC, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) return true;

    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const token = BEARER.exec(request.headers.authorization ?? '')?.[1];

    if (!token) throw unauthenticated();

    try {
      const payload = await this.jwt.verifyAsync<{ sub?: unknown }>(token, {
        algorithms: ['HS256'],
      });

      if (typeof payload.sub !== 'string') throw unauthenticated();
      request.user = { id: payload.sub };
    } catch {
      throw unauthenticated();
    }

    return true;
  }
}

function unauthenticated(): AppError {
  return new AppError('UNAUTHENTICATED', 'Se necesita iniciar sesión');
}
