import { AuthRequestDTO, AuthResponseDTO } from "../dto/auth.dto";
import { AuthRepository } from "../repository/AuthRepository";

export class AuthService {
  constructor(private readonly authRepository: AuthRepository) {}

  async register(
    requestDto: AuthRequestDTO,
  ): Promise<AuthResponseDTO | undefined> {
    const savedUser = await this.authRepository.save(requestDto);
    return; 
  }
}
