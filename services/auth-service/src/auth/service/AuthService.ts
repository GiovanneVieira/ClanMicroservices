import { AuthRequestDTO, AuthResponseDTO } from "../dto/auth.dto";
import { EmailAlreadyExistsException } from "../exception/emailAlreadyExists.exception";
import { AuthRepository } from "../repository/AuthRepository";

export class AuthService {
  constructor(private readonly authRepository: AuthRepository) {}

  async register(
    requestDto: AuthRequestDTO,
  ): Promise<AuthResponseDTO | undefined> {
    if (await this.authRepository.existsByEmail(requestDto.email)) {
      throw new EmailAlreadyExistsException();
    }
    const savedUser = await this.authRepository.save(requestDto);
    return {
      accessToken: "abcd",
      refreshToken: "efgh",
    };
  }
}
