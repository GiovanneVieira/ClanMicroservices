import { BusinessException } from "shared-pkg";

export class EmailAlreadyExistsException extends BusinessException {
  constructor(message?: string) {
    super(message ?? "Email already exists", 400);
  }
}
