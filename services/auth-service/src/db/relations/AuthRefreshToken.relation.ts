import { defineRelations } from "drizzle-orm";
import { authCredentials } from "../schemas/AuthCredentials.schema";
import { refreshToken } from "../schemas/RefreshToken.schema";

export const userRefreshTokenRelation = defineRelations(
  { authCredentials, refreshToken },
  (r) => {
    return {
      refreshToken: {
        user: r.one.authCredentials({
          from: r.refreshToken.userId,
          to: r.authCredentials.id,
        }),
      },
      userCredentials: {
        refreshTokens: r.many.refreshToken(),
      },
    };
  },
);
