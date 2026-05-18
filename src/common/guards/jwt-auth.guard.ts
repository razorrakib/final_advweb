/*
Summary:
- Wraps passport JWT strategy into a Nest Guard
- If token is valid, request.user is populated
*/
import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
