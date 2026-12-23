import {
  refreshToken,
  RefreshToken,
} from "../../db/schemas/RefreshToken.schema";
import { RefreshTokenRepository } from "./RefreshTokenRepository";
import { eq } from "drizzle-orm";
import { DbType } from "../..";

export class RefreshTokenRepositoryImpl implements RefreshTokenRepository {
  constructor(private readonly db: DbType) {}

  async findAll(): Promise<RefreshToken[]> {
    const result = await this.db.select().from(refreshToken);
    return result;
  }
  async findByUserId(userId: string): Promise<RefreshToken> {
    const [result] = await this.db
      .select()
      .from(refreshToken)
      .where(eq(refreshToken.userId, userId))
      .limit(1);

    return result;
  }
  async save(entity: RefreshToken): Promise<RefreshToken> {
    const [result] = await this.db
      .insert(refreshToken)
      .values(entity)
      .returning();

    return result;
  }
  async findById(id: string): Promise<RefreshToken> {
    const [result] = await this.db
      .select()
      .from(refreshToken)
      .where(eq(refreshToken.id, id))
      .limit(1);

    return result;
  }
}
