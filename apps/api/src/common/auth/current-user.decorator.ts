import { createParamDecorator, type ExecutionContext } from '@nestjs/common';
import { AppError } from '../errors/app-error.js';
import type { AuthenticatedRequest, AuthUser } from './authenticated-request.js';

/** The user the global guard authenticated. Only valid on non-public routes. */
export const CurrentUser = createParamDecorator(
  (_data: unknown, context: ExecutionContext): AuthUser => {
    const { user } = context.switchToHttp().getRequest<AuthenticatedRequest>();

    if (!user) {
      throw new AppError('UNAUTHENTICATED', 'Se necesita iniciar sesión');
    }

    return user;
  },
);

/** For public routes that answer more to someone with a session. */
export const OptionalUser = createParamDecorator(
  (_data: unknown, context: ExecutionContext): AuthUser | undefined =>
    context.switchToHttp().getRequest<AuthenticatedRequest>().user,
);
