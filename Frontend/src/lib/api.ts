export class ApiError extends Error {
  status: number;
  details: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

const API_URL = (import.meta.env.VITE_API_URL ?? import.meta.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000").replace(/\/$/, "");

type RequestOptions = RequestInit & {
  retries?: number;
  retryDelayMs?: number;
};

const sleep = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

async function parseResponse(response: Response) {
  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    return response.json();
  }
  return response.text();
}

export async function apiFetch<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { retries = 2, retryDelayMs = 450, headers, ...init } = options;
  const url = `${API_URL}${path.startsWith("/") ? path : `/${path}`}`;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      const response = await fetch(url, {
        ...init,
        headers: {
          "Content-Type": "application/json",
          ...headers,
        },
      });

      const body = await parseResponse(response);
      if (!response.ok) {
        const message = typeof body === "object" && body && "detail" in body ? String(body.detail) : response.statusText;
        throw new ApiError(message || "Request failed", response.status, body);
      }

      return body as T;
    } catch (error) {
      const isLastAttempt = attempt === retries;
      const canRetry = !(error instanceof ApiError) || error.status >= 500;

      if (isLastAttempt || !canRetry) {
        if (error instanceof ApiError) throw error;
        throw new ApiError("Unable to reach Vahnova API. Check that the backend is running.", 0, error);
      }

      await sleep(retryDelayMs * (attempt + 1));
    }
  }

  throw new ApiError("Request failed", 0);
}

export const apiConfig = {
  baseUrl: API_URL,
};
