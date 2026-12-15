import { db } from "../..";
import { AuthRepositoryImpl } from "../repository/AuthRepository.impl";
import { AuthService } from "../service/AuthService";

export const authModule = () => {
  const authRepository = new AuthRepositoryImpl(db);
  const authService = new AuthService(authRepository);

  return {
    authRepository,
    authService,
  };
};
