import { SimpleRepository } from "shared-pkg";
import {
  AuthCredentials,
} from "../../db/schemas/AuthCredentials.schema";

export interface AuthRepository extends SimpleRepository<
  AuthCredentials,
  string
> {
  findByEmail(email: string): Promise<AuthCredentials>;
  findByRefreshToken(tokenId: string): Promise<AuthCredentials>;
  existsByEmail(email: string): Promise<boolean>;
}
