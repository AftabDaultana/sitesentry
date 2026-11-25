import type { ApiErrorResponse } from "@/types/auth";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000";

export class ApiError extends Error {
  status: number;
  data?: ApiErrorResponse;

  constructor(message: string, status: number, data?: ApiErrorResponse) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

let refreshPromise: Promise<boolean> | null = null;

async function refreshSession(): Promise<boolean> {
  if (!refreshPromise) {
    refreshPromise = fetch(`${API_BASE_URL}/auth/refresh`, {
      method: "POST",
      credentials: "include",
    })
      .then((res) => res.ok)
      .catch(() => false)
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

function extractErrorMessage(
  data: ApiErrorResponse | null,
  fallback: string,
): string {
  if (!data?.message) return fallback;
  if (Array.isArray(data.message)) return data.message.join(", ");
  return data.message;
}

interface RequestOptions extends Omit<RequestInit, "body"> {
  body?: BodyInit | Record<string, unknown> | null;
  skipRefresh?: boolean;
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestOptions = {},
): Promise<T> {
  const { body, headers, skipRefresh = false, ...rest } = options;

  const isFormData =
    typeof FormData !== "undefined" && body instanceof FormData;

  const resolvedHeaders = new Headers(headers);
  if (
    !isFormData &&
    body !== undefined &&
    body !== null &&
    !resolvedHeaders.has("Content-Type")
  ) {
    resolvedHeaders.set("Content-Type", "application/json");
  }

  const serializedBody =
    body === undefined || body === null
      ? undefined
      : isFormData || typeof body === "string"
        ? body
        : JSON.stringify(body);

  const executeFetch = () =>
    fetch(`${API_BASE_URL}${endpoint}`, {
      ...rest,
      headers: resolvedHeaders,
      body: serializedBody,
      credentials: "include",
    });

  let response = await executeFetch();

  if (response.status === 401 && !skipRefresh) {
    const refreshed = await refreshSession();
    if (refreshed) {
      response = await executeFetch();
    }
  }

  const contentType = response.headers.get("content-type") ?? "";
  const isJson = contentType.includes("application/json");
  const parsedBody = isJson
    ? ((await response.json().catch(() => null)) as ApiErrorResponse | T | null)
    : null;

  if (!response.ok) {
    const errorPayload = parsedBody as ApiErrorResponse | null;
    throw new ApiError(
      extractErrorMessage(
        errorPayload,
        `Request failed with status ${response.status}`,
      ),
      response.status,
      errorPayload ?? undefined,
    );
  }

  return parsedBody as T;
}
