import { Role } from "../../db/enums/role";
import { AuthCredentials } from "../../db/schemas/AuthCredentials.schema";
import { AuthRequestDTO } from "../dto/auth.dto";
import { AppDate } from "shared-pkg";

export class AuthMapper {
  toEntity(requestDto: AuthRequestDTO): AuthCredentials {
    return {
      id: Bun.randomUUIDv7(),
      createdAt: new AppDate().getDate(),
      updatedAt: new AppDate().getDate(),
      emailVerified: false,
      role: Role.USER,
      ...requestDto,
    };
  }
}
