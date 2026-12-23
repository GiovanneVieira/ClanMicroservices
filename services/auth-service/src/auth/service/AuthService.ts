import { hashPassowrd, pinoLogger, verifyPassword } from "shared-pkg";
import { AuthRequestDTO, AuthResponseDTO } from "../dto/auth.dto";
import { EmailAlreadyExistsException } from "../exception/emailAlreadyExists.exception";
import { AuthRepository } from "../repository/AuthRepository";
import { JwtPayload, TokenService } from "./TokenService";
import { env } from "../../";
import { AuthMapper } from "../mapper/AuthMapper";
import { InvalidCredentialsException } from "../exception/invalidCredentialsException";
import { UserNotFoundException } from "../exception/userNotFundException";

export class AuthService {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly tokenService: TokenService,
    private readonly authMapper: AuthMapper,
  ) {}

  async register(requestDto: AuthRequestDTO) {
    if (await this.authRepository.existsByEmail(requestDto.email)) {
      throw new EmailAlreadyExistsException();
    }

    const newUser = this.authMapper.toEntity(requestDto);

    const hashedPassword = await hashPassowrd(requestDto.password);

    const savedUser = await this.authRepository.save({
      ...newUser,
      password: hashedPassword,
    });

    return {
      message: "User registered successfully",
    };
  }

  async login(requestDto: AuthRequestDTO): Promise<AuthResponseDTO> {
    if (!(await this.authRepository.existsByEmail(requestDto.email))) {
      throw new InvalidCredentialsException();
    }

    const user = await this.authRepository.findByEmail(requestDto.email);

    const isPassword = await verifyPassword(requestDto.password, user.password);

    if (!isPassword) {
      throw new InvalidCredentialsException();
    }

    const refreshTokenPayload: JwtPayload = {
      subject: user.id,
      expiration: env.REFRESH_TOKEN_EXPIRATION,
    };

    const accessTokenPayload: JwtPayload = {
      subject: user.id,
      expiration: env.ACCESS_TOKEN_EXPIRATION,
    };

    const accessToken =
      await this.tokenService.generateAccessToken(accessTokenPayload);

    const refreshToken =
      await this.tokenService.generateRefreshToken(refreshTokenPayload);

    return {
      accessToken,
      refreshToken,
    };
  }

  async getUserById(userId: string) {
    const user = await this.authRepository.findById(userId);
    if (!user) {
      throw new UserNotFoundException();
    }
    return user;
  }

  async validateToken(token: string) {
    return await this.tokenService.extractPayload(token);
  }
}
