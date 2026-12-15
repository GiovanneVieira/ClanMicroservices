import { SimpleRepository } from "shared-pkg";
import { AuthCredentialsInsert } from "../../db/schemas/AuthCredentials.schema";
import { uuid } from "zod";

export interface AuthRepository extends SimpleRepository<
  AuthCredentialsInsert,
  string
> {
  findByEmail(email: string): Promise<AuthCredentialsInsert | undefined>;
  existsByEmail(email: string): Promise<boolean | undefined>;
}
