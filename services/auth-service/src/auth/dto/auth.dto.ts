import { z } from "zod";

export const authRequestDTO = z.object({
  email: z.email({
    error: "Enter a valid email",
  }),
  password: z.string().min(8, {
    error: "Password must be at least 8 characters long",
  }),
});

export const authResponseDTO = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
});

export type AuthRequestDTO = z.infer<typeof authRequestDTO>;
export type AuthResponseDTO = z.infer<typeof authResponseDTO>;
