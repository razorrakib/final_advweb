// Custom decorator that marks which roles can access a route.
// Usage: @Roles(Role.ADMIN) or @Roles(Role.ADMIN, Role.MANAGER)
import { SetMetadata } from '@nestjs/common';
import { Role } from '../enums/role.enum';

export const ROLES_KEY = 'roles';
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
