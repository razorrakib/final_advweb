/*
Summary:
- Custom @Roles('admin'|'manager') decorator
- Used by RolesGuard to enforce role-based access control
*/
import { SetMetadata } from '@nestjs/common';

export type Role = 'admin' | 'manager';
export const ROLES_KEY = 'roles';
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
