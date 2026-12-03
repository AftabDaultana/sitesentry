import { AxiosError } from "axios";

interface ApiErrorPayload {
  message?: string | string[];
}

export function extractAxiosError(err: unknown, fallback: string): string {
  const axiosError = err as AxiosError<ApiErrorPayload>;
  const msg = axiosError?.response?.data?.message;

  if (Array.isArray(msg)) {
    return msg.join(", ");
  }

  if (typeof msg === "string" && msg.trim().length > 0) {
    return msg;
  }

  if (err instanceof Error && err.message) {
    return err.message;
  }

  return fallback;
}
