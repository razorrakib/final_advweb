// ─────────────────────────────────────────────────────────────
// auth.controller.ts
// Public endpoints — no JWT required.
//
// POST /auth/admin/login
// POST /auth/manager/login
// ─────────────────────────────────────────────────────────────
import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('admin/login')
  adminLogin(@Body() dto: LoginDto) {
    return this.authService.adminLogin(dto);
  }

  @Post('manager/login')
  managerLogin(@Body() dto: LoginDto) {
    return this.authService.managerLogin(dto);
  }
}
