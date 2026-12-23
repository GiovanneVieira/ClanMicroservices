import { AuthCredentials } from "../../db/schemas/AuthCredentials.schema";
import { AuthRepository } from "./AuthRepository";
import { eq } from "drizzle-orm";
import { authCredentials } from "../../db/schemas/AuthCredentials.schema";
import { DbType } from "../..";

export class AuthRepositoryImpl implements AuthRepository {
  constructor(private readonly db: DbType) {}
  async existsByEmail(email: string): Promise<boolean> {
    const [result] = await this.db
      .select()
      .from(authCredentials)
      .where(eq(authCredentials.email, email))
      .limit(1);
    return result !== undefined;
  }

  async findByEmail(email: string): Promise<AuthCredentials> {
    const [result] = await this.db
      .select()
      .from(authCredentials)
      .where(eq(authCredentials.email, email))
      .limit(1);

    return result;
  }
  async save(entity: AuthCredentials): Promise<AuthCredentials> {
    const [result] = await this.db
      .insert(authCredentials)
      .values(entity)
      .returning();

    return result;
  }
  async findById(id: string): Promise<AuthCredentials> {
    const [result] = await this.db
      .select()
      .from(authCredentials)
      .where(eq(authCredentials.id, id))
      .limit(1);

    return result;
  }
  async findAll(): Promise<AuthCredentials[]> {
    const result = await this.db.select().from(authCredentials);
    return result;
  }

  async findByRefreshToken(token: string): Promise<AuthCredentials> {
    const [result] = await this.db.query.authCredentials.findMany({
      where: {
        refreshTokens: {
          token: token,
        },
      },
    });
    return result;
  }
}
