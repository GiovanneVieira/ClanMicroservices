import { SimpleRepository } from "shared";
import { AuthCredentialsInsert } from "../../db/schemas/AuthCredentials.schema";
import { uuid } from "zod";

export interface AuthRepository extends SimpleRepository<
  AuthCredentialsInsert,
  string
> {
  findByEmail(email: string): Promise<AuthCredentialsInsert | undefined>;
}
