// ─────────────────────────────────────────────────────────────
// manager.controller.ts
//
// POSTMAN ENDPOINTS:
//   POST /manager/signup      — Create manager account (no auth)
//   GET  /manager/profile     — Get own profile (Manager JWT)
// ─────────────────────────────────────────────────────────────
import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ManagerService } from './manager.service';
import { CreateManagerDto } from './dto/create-manager.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';

@Controller('manager')
export class ManagerController {
  constructor(private managerService: ManagerService) {}

  // Public — no auth needed for signup
  @Post('signup')
  signup(@Body() dto: CreateManagerDto) {
    return this.managerService.signup(dto);
  }

  // Protected — manager sees their own profile + shop status
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.MANAGER)
  @Get('profile')
  getProfile(@Request() req) {
    return this.managerService.getProfile(req.user.id);
  }
}
