export const HEALTH_CHECK_API_URL = "https://jsonplaceholder.typicode.com/posts/1";

export type HealthCheckPost = {
  id: number;
  title: string;
  body: string;
};

export type HealthCheckResult =
  | { ok: true; post: HealthCheckPost }
  | { ok: false; message: string };

function isHealthCheckPost(value: unknown): value is HealthCheckPost {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === "number" &&
    Number.isFinite(candidate.id) &&
    typeof candidate.title === "string" &&
    candidate.title.trim().length > 0 &&
    typeof candidate.body === "string"
  );
}

/**
 * Fetches the sample health-check post from the public JSONPlaceholder API
 * and returns a typed result without throwing on network or payload errors.
 */
export async function fetchHealthCheckPost(): Promise<HealthCheckResult> {
  try {
    const response = await fetch(HEALTH_CHECK_API_URL, {
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      return {
        ok: false,
        message: `The health-check endpoint responded with status ${response.status}.`,
      };
    }

    const payload: unknown = await response.json();

    if (!isHealthCheckPost(payload)) {
      return {
        ok: false,
        message: "The health-check endpoint returned an unexpected response format.",
      };
    }

    return {
      ok: true,
      post: {
        id: payload.id,
        title: payload.title,
        body: payload.body,
      },
    };
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError") {
      return {
        ok: false,
        message: "The health-check request timed out. Please try again shortly.",
      };
    }

    return {
      ok: false,
      message: "We couldn’t reach the health-check service. Please try again shortly.",
    };
  }
}
