import { type ContentfulStatusCode } from "hono/utils/http-status";

export abstract class BusinessException extends Error {
  status: ContentfulStatusCode;
  constructor(message: string, status: ContentfulStatusCode) {
    super(message);
    this.status = status;
  }
}
