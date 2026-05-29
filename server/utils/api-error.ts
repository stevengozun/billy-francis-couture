export class ApiError extends Error {
  status: number;
  details?: unknown;
  constructor(status: number, message: string, details?: unknown) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

export const badRequest = (msg: string, details?: unknown) => new ApiError(400, msg, details);
export const unauthorized = (msg = "Unauthorized") => new ApiError(401, msg);
export const notFound = (msg = "Not found") => new ApiError(404, msg);
export const serverError = (msg = "Internal error") => new ApiError(500, msg);
