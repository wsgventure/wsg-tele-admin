/**
 * @param ms miliseconds in number
 * @returns Promise
 */
export function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function getAccessToken(): string | null {
  return typeof window !== "undefined"
    ? localStorage.getItem("access_token")
    : null;
}

export function getRefreshToken(): string | null {
  return typeof window !== "undefined"
    ? localStorage.getItem("refresh_token")
    : null;
}
