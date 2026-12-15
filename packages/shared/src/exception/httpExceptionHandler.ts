import { BlankEnv, HTTPResponseError } from "hono/types";
import { BusinessException } from "./business.exception";
import { Context } from "hono";

export function httpExceptionHandler(
  err: Error | HTTPResponseError,
  c: Context<BlankEnv, any, {}>,
): Promise<Response> | Response {
  if (err instanceof BusinessException) {
    return c.json(
      {
        message: err.message,
        status: err.status,
      },
      err.status,
    );
  }
  return c.json(
    {
      message: "Internal Server Error",
      status: 500,
    },
    500,
  );
}
