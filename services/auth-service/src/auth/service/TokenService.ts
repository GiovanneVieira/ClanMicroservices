import { env } from "../../";
import { SignJWT, jwtVerify } from "jose";
import { RefreshTokenRepository } from "../repository/RefreshTokenRepository";
import { RedisService } from "../../redis";
import { AppDate, pinoLogger } from "shared-pkg";
import { JwtValidationException } from "../exception/jwtValidationException";

export interface JwtPayload {
  subject: string;
  expiration: number;
}

export class TokenService {
  private readonly key: Uint8Array;
  constructor(
    private readonly refreshTokenRepository: RefreshTokenRepository,
    private readonly redisService: RedisService,
  ) {
    this.key = new TextEncoder().encode(env.JWT_TOKEN_SECRET);
  }

  private async generateToken(payload: JwtPayload): Promise<string> {
    const { subject, expiration } = payload;
    const jwt = new SignJWT();
    jwt.setSubject(subject);
    jwt.setIssuedAt(new Date());
    jwt.setIssuer("auth-service");
    jwt.setExpirationTime(new Date(Date.now() + expiration));
    jwt.setJti(Bun.randomUUIDv7());
    jwt.setProtectedHeader({
      alg: "HS512",
    });

    return await jwt.sign(this.key);
  }

  async generateRefreshToken(payload: JwtPayload): Promise<string> {
    const refreshToken = await this.generateToken(payload);

    const savedToken = await this.refreshTokenRepository.save({
      id: Bun.randomUUIDv7(),
      userId: payload.subject,
      token: refreshToken,
      expiresAt: new AppDate(Date.now() + payload.expiration).getDate(),
      createdAt: new AppDate().getDate(),
    });

    return savedToken.token;
  }

  async generateAccessToken(payload: JwtPayload): Promise<string> {
    const accessToken = await this.generateToken(payload);

    const key = `access_token:user:${payload.subject}`;
    await this.redisService.set(key, accessToken, payload.expiration / 1000);
    return accessToken;
  }

  async extractPayload(token: string) {
    try {
      const { payload } = await jwtVerify(token, this.key);
      return payload;
    } catch (err) {
      throw new JwtValidationException();
    }
  }
}
