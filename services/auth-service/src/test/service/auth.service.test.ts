import { beforeAll, describe } from "vitest";
import { AuthRepository } from "../../auth/repository/AuthRepository";
import { vi } from "vitest";
import { AuthRepositoryImpl } from "../../auth/repository/AuthRepository.impl";
import { db } from "../..";
import { AuthService } from "../../auth/service/AuthService";

describe("Auth Service unit test", () => {
  const mockedDb = vi.mockObject(db);
  const authRepository = vi.mockObject(new AuthRepositoryImpl(mockedDb));
  beforeAll(() => {
    
  })

});
