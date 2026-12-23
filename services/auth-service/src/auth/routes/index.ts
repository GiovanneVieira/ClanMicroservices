import { Role } from "../../db/enums/role";

export const baseServicePath = "/auth-service";

export const publicRoutes = [
  `${baseServicePath}/register`,
  `${baseServicePath}/login`,
  `${baseServicePath}/validate-token`,
];

export class Permissions {
  private readonly role: Role;
  private readonly permissions: Role[];
  constructor(role: Role) {
    this.permissions = [];
    this.role = role;
    if (role === Role.ADMIN) {
      this.permissions = [Role.ADMIN, Role.USER, Role.GUEST];
    }
    if (role === Role.USER) {
      this.permissions = [Role.USER, Role.GUEST];
    }
    if (role === Role.GUEST) {
      this.permissions = [Role.GUEST];
    }
  }
  getPermissions(): Role[] {
    return this.permissions;
  }
}
