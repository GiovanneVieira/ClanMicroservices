import { describe, expect, it } from "vitest";
import { AuthMapper } from "../../auth/mapper/AuthMapper";
import { Role } from "../../db/enums/role";


describe("Auth Mapper test", () => {
  it("should map AuthRequestDTO to AuthCredentials entity", () => {
    const authMapper = new AuthMapper();
    const requestDto = {
      email: "test@email.com",
      password: "hashed-password",
    };
    const entity = authMapper.toEntity(requestDto);
    const id = entity.id;
    expect(entity).toEqual({
      id,
      ...requestDto,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
      emailVerified: false,
      role: Role.USER,
    });
  });
});
