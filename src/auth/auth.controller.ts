/*
Summary:
- Auth endpoints for Postman testing:
  POST /auth/admin/register  (bootstrap only)
  POST /auth/admin/login
  POST /auth/manager/login
*/
import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterAdminDto } from './dto/register-admin.dto';

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Post('admin/register')
  registerAdmin(@Body() dto: RegisterAdminDto) {
    return this.auth.registerFirstAdmin(dto);
  }

  @Post('admin/login')
  adminLogin(@Body() dto: LoginDto) {
    return this.auth.adminLogin(dto.email, dto.password);
  }

  @Post('manager/login')
  managerLogin(@Body() dto: LoginDto) {
    return this.auth.managerLogin(dto.email, dto.password);
  }
}
