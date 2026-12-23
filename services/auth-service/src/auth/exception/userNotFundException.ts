import { BusinessException } from "shared-pkg";

export class UserNotFoundException extends BusinessException {
  constructor(message?: string) {
    super(message ?? "User not found", 404);
  }
}
