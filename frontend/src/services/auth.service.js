export class AuthRequestError extends Error {
  constructor(message, status = 0) {
    super(message);

    this.name = "AuthRequestError";
    this.userMessage = message;
    this.status = status;
  }
}

/**
 * Creates an authentication service for an existing REST API.
 *
 * @param {{
 *   baseUrl?: string,
 *   loginPath: string,
 *   registerPath: string,
 *   getCsrfToken?: () => Promise<string> | string
 * }} config
 */
export function createAuthService({
  baseUrl = "",
  loginPath,
  registerPath,
  getCsrfToken,
} = {}) {
  async function request(path, payload) {
    if (!path) {
      throw new AuthRequestError(
        "The authentication endpoint has not been configured."
      );
    }

    const url = `${baseUrl.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;

    const headers = {
      "Content-Type": "application/json",
      Accept: "application/json",
    };

    if (typeof getCsrfToken === "function") {
      const csrfToken = await getCsrfToken();

      if (csrfToken) {
        headers["X-CSRF-Token"] = csrfToken;
      }
    }

    const controller = new AbortController();

    const timeoutId = setTimeout(
      () => controller.abort(),
      15000
    );

    try {
      const response = await fetch(url, {
        method: "POST",
        headers,
        credentials: "include",
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new AuthRequestError(
          getErrorMessage(response.status),
          response.status
        );
      }

      if (response.status === 204) {
        return null;
      }

      const contentType =
        response.headers.get("content-type") || "";

      if (!contentType.includes("application/json")) {
        throw new AuthRequestError(
          "The server returned an unexpected response."
        );
      }

      const data = await response.json();

      // Supports APIs that return success: false with JSON.
      if (data?.success === false) {
        throw new AuthRequestError(
          "Authentication could not be completed. Please check your details."
        );
      }

      return data;
    } catch (error) {
      if (error instanceof AuthRequestError) {
        throw error;
      }

      if (error.name === "AbortError") {
        throw new AuthRequestError(
          "The request timed out. Please try again."
        );
      }

      throw new AuthRequestError(
        "Unable to connect to the server. Please try again."
      );
    } finally {
      clearTimeout(timeoutId);
    }
  }

  return {
    login(credentials) {
      return request(loginPath, credentials);
    },

    register(details) {
      return request(registerPath, details);
    },
  };
}

function getErrorMessage(status) {
  switch (status) {
    case 400:
    case 422:
      return "Please check your information and try again.";

    case 401:
      return "The email address or password is incorrect.";

    case 403:
      return "This request could not be authorised.";

    case 409:
      return "Unable to create an account with these details.";

    case 429:
      return "Too many attempts. Please wait and try again.";

    default:
      return "Something went wrong. Please try again later.";
  }
}

export const authService = createAuthService({
  baseUrl: import.meta.env.VITE_API_BASE_URL || "",
  loginPath: import.meta.env.VITE_AUTH_LOGIN_PATH || "/api/users/login/",
  registerPath:
    import.meta.env.VITE_AUTH_REGISTER_PATH || "/api/users/register/",
});