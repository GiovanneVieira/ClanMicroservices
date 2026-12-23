import { SimpleRepository } from "shared-pkg";
import { RefreshToken } from "../../db/schemas/RefreshToken.schema";

export interface RefreshTokenRepository extends SimpleRepository<
  RefreshToken,
  string
> {
  findByUserId(userId: string): Promise<RefreshToken>;
}
