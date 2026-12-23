import { defineRelations } from "drizzle-orm";
import { authCredentials } from "../schemas/AuthCredentials.schema";
import { refreshToken } from "../schemas/RefreshToken.schema";

export const userRefreshTokenRelation = defineRelations(
  { authCredentials, refreshToken },
  (r) => {
    return {
      refreshToken: {
        credentials: r.one.authCredentials({
          from: r.refreshToken.userId,
          to: r.authCredentials.id,
        }),
      },
      authCredentials: {
        refreshTokens: r.many.refreshToken(),
      },
    };
  },
);
