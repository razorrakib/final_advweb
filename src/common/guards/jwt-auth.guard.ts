// Validates the Bearer token in the Authorization header.
// If invalid or missing → 401 Unauthorized automatically.
import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
