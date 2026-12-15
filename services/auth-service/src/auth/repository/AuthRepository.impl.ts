import {
  authCredentials,
  AuthCredentialsInsert,
} from "../../db/schemas/AuthCredentials.schema";
import { AuthRepository } from "./AuthRepository";
import { NodePgDatabase } from "drizzle-orm/node-postgres";
import { eq } from "drizzle-orm";

export class AuthRepositoryImpl implements AuthRepository {
  constructor(private readonly db: NodePgDatabase) {}
  async existsByEmail(email: string): Promise<boolean | undefined> {
    const [result] = await this.db
      .select()
      .from(authCredentials)
      .where(eq(authCredentials.email, email))
      .limit(1);
    return result !== undefined;
  }

  async findByEmail(email: string): Promise<AuthCredentialsInsert | undefined> {
    const [result] = await this.db
      .select()
      .from(authCredentials)
      .where(eq(authCredentials.email, email))
      .limit(1);

    return result;
  }
  async save(
    entity: AuthCredentialsInsert,
  ): Promise<AuthCredentialsInsert | undefined> {
    const [result] = await this.db
      .insert(authCredentials)
      .values(entity)
      .returning();

    return result;
  }
  async findById(id: string): Promise<AuthCredentialsInsert | undefined> {
    const [result] = await this.db
      .select()
      .from(authCredentials)
      .where(eq(authCredentials.id, id))
      .limit(1);

    return result;
  }
  async findAll(): Promise<AuthCredentialsInsert[] | undefined> {
    return await this.db.select().from(authCredentials);
  }
}
