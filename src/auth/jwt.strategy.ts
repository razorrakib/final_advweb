/*
Summary:
- Passport JWT strategy:
  - Reads token from "Authorization: Bearer <token>"
  - Validates signature with JWT_SECRET
  - Exposes payload as req.user
*/
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

export type JwtPayload = {
  sub: number;
  role: 'admin' | 'manager';
  email: string;
  shopId?: number;
};

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: config.get<string>('JWT_SECRET'),
    });
  }

  validate(payload: JwtPayload) {
    return payload; // becomes req.user
  }
}
