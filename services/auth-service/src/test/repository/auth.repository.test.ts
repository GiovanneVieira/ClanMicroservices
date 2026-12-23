import { describe, it } from "bun:test";
import { afterAll, afterEach, beforeAll, beforeEach, expect } from "vitest";
import { AuthRepositoryImpl } from "../../auth/repository/AuthRepository.impl";
import { AuthRepository } from "../../auth/repository/AuthRepository";
import { type DbType } from "../..";
import { Role } from "../../db/enums/role";
import { applyTestMigrations, startTestDb, startTestPgContainer } from "..";
import { StartedPostgreSqlContainer } from "@testcontainers/postgresql";
import {
  type AuthCredentials,
  authCredentials,
} from "../../db/schemas/AuthCredentials.schema";
import { pinoLogger } from "shared-pkg";
import { DrizzleQueryError } from "drizzle-orm";

describe("AuthRepository Integration Test", () => {
  let authRepository: AuthRepository;
  let pgTestContainer: StartedPostgreSqlContainer;
  let db: DbType;
  let savedTestUser: AuthCredentials;

  beforeAll(async () => {
    pgTestContainer = await startTestPgContainer();
    const dbUrl = pgTestContainer.getConnectionUri();
    db = await startTestDb(dbUrl);
    await applyTestMigrations(db);
    authRepository = new AuthRepositoryImpl(db);
  });

  beforeEach(async () => {
    savedTestUser = await authRepository.save({
      id: Bun.randomUUIDv7(),
      email: "test@email.com",
      password: "hashed-password",
      role: Role.USER,
      createdAt: new Date(),
      updatedAt: new Date(),
      emailVerified: false,
    });
  });

  afterEach(async () => {
    await db.delete(authCredentials);
  });

  it("save should persist the user and return it", async () => {
    const newUser = {
      id: Bun.randomUUIDv7(),
      email: "abcdefgh@email.com",
      password: "hashed-password",
      role: Role.USER,
      createdAt: new Date(),
      updatedAt: new Date(),
      emailVerified: false,
    };
    const savedUser = await authRepository.save(newUser);

    expect(savedUser).toEqual(newUser);
  });


  it("expect findAll to return all users", async () => {
    const users = await authRepository.findAll();
    expect(users).toHaveLength(1);
    expect(users[0]).toEqual(savedTestUser);
  })

  it("save should not allow to save a user with the same email", async () => {
    const newUser = {
      id: Bun.randomUUIDv7(),
      email: "test@email.com",
      password: "hashed-password",
      role: Role.USER,
      createdAt: new Date(),
      updatedAt: new Date(),
      emailVerified: false,
    };


    expect(authRepository.save(newUser)).rejects.toThrow(DrizzleQueryError);
    expect(authRepository.save(newUser)).rejects.toThrow(
      "insert into",
    );
  });

  it("existsByEmail should return true when it exists and false when it doesnt", async () => {
    const result = await authRepository.existsByEmail("test@email.com");
    const result2 = await authRepository.existsByEmail(
      "testtestandotestando@email.com",
    );
    expect(result).toBe(true);
    expect(result2).toBe(false);
  });

  it("findByEmail should return the user when it exists and undefined when it doesnt", async () => {
    const result = await authRepository.findByEmail(savedTestUser.email);
    const result2 = await authRepository.findByEmail("test@testetestando.com");

    expect(result).toEqual(savedTestUser);
    expect(result2).toBe(undefined);
  });

  it("findById should return the user when it exists and undefined when it doesnt", async () => {
    const result = await authRepository.findById(savedTestUser.id);
    const result2 = await authRepository.findById(Bun.randomUUIDv7());

    expect(result).toEqual(savedTestUser);
    expect(result2).toBe(undefined);
  });
});
