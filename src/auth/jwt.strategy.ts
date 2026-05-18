// ─────────────────────────────────────────────────────────────
// jwt.strategy.ts
// Runs on every protected request to decode + verify the JWT.
// The object returned from validate() becomes req.user.
// ─────────────────────────────────────────────────────────────
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: process.env.JWT_SECRET || 'default_secret',
    });
  }

  // Called after the token signature is verified
  async validate(payload: { sub: number; email: string; role: string }) {
    if (!payload) throw new UnauthorizedException();
    // This becomes req.user in every controller
    return { id: payload.sub, email: payload.email, role: payload.role };
  }
}
