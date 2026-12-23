import { redisModule } from "../../redis";
import { AuthMapper } from "../mapper/AuthMapper";
import { AuthRepositoryImpl } from "../repository/AuthRepository.impl";
import { RefreshTokenRepositoryImpl } from "../repository/RefreshTokenRepository.impl";
import { AuthService } from "../service/AuthService";
import { TokenService } from "../service/TokenService";

export const authModule = async () => {
  const db = await import("../../index").then((module) => module.db);
  const authRepository = new AuthRepositoryImpl(db);
  const refreshTokenRepository = new RefreshTokenRepositoryImpl(db);
  const { redisService } = redisModule();
  const tokenService = new TokenService(refreshTokenRepository, redisService);
  const authMapper = new AuthMapper();
  const authService = new AuthService(authRepository, tokenService, authMapper);

  return {
    authRepository,
    authService,
    tokenService,
  };
};
