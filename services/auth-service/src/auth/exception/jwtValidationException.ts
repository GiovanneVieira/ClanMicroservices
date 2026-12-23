import { BusinessException } from "shared-pkg";

export class JwtValidationException extends BusinessException {
  constructor(message?: string) {
    super(message ?? "Not authenticated", 401);
  }
}
