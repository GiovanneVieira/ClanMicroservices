import { BusinessException } from "shared-pkg";

export class InvalidCredentialsException extends BusinessException {
  constructor(message?: string) {
    super(message ?? "Invalid credentials verify email and password", 400);
  }
}
