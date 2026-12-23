// import {
//   refreshToken,
//   RefreshToken,
// } from "../../db/schemas/RefreshToken.schema";
// import { RefreshTokenRepository } from "./RefreshTokenRepository";
// import { eq } from "drizzle-orm";
// import { DbType } from "../..";

import { afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { applyTestMigrations, startTestDb, startTestPgContainer } from "..";
import { RefreshTokenRepositoryImpl } from "../../auth/repository/RefreshTokenRepository.impl";
import {
  RefreshToken,
  refreshToken,
} from "../../db/schemas/RefreshToken.schema";
import { DrizzleQueryError } from "drizzle-orm";
import { pinoLogger } from "shared-pkg";

// export class RefreshTokenRepositoryImpl implements RefreshTokenRepository {
//   constructor(private readonly db: DbType) {}

//   async findAll(): Promise<RefreshToken[]> {
//     const result = await this.db.select().from(refreshToken);
//     return result;
//   }
//   async findByUserId(userId: string): Promise<RefreshToken> {
//     const [result] = await this.db
//       .select()
//       .from(refreshToken)
//       .where(eq(refreshToken.userId, userId))
//       .limit(1);

//     return result;
//   }
//   async save(entity: RefreshToken): Promise<RefreshToken> {
//     const [result] = await this.db
//       .insert(refreshToken)
//       .values(entity)
//       .returning();

//     return result;
//   }
//   async findById(id: string): Promise<RefreshToken> {
//     const [result] = await this.db
//       .select()
//       .from(refreshToken)
//       .where(eq(refreshToken.id, id))
//       .limit(1);

//     return result;
//   }
// }

describe("RefreshTokenRepository integration test", async () => {
  const pgContainer = await startTestPgContainer();
  const db = await startTestDb(pgContainer.getConnectionUri());
  await applyTestMigrations(db);
  const refreshTokenRepository = new RefreshTokenRepositoryImpl(db);

  beforeEach(async () => {
    const testToken: RefreshToken = {
      id: Bun.randomUUIDv7(),
      token: "test-refresh-token",
      userId: Bun.randomUUIDv7(),
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
    };

    await refreshTokenRepository.save(testToken);
  });

  afterEach(async () => {
    await db.delete(refreshToken);
  });

  it("save should not persist when userId doesnt exists on authCredentials", async () => {
    const newToken: RefreshToken = {
      id: Bun.randomUUIDv7(),
      token: "refresh-token-from-test",
      userId: Bun.randomUUIDv7(),
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
    };
  });
});
