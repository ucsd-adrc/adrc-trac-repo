import { RequestCookies } from "next/dist/compiled/@edge-runtime/cookies";

export function parseCookies(cookieHeader?: string): Record<string, string> {
  const cookies: Record<string, string> = {};
  if (cookieHeader) {
    cookieHeader.split(";").forEach((cookie) => {
      const [name, ...rest] = cookie.split("=");
      cookies[name.trim()] = decodeURIComponent(rest.join("="));
    });
  }
  return cookies;
}

export interface CookieOptions {
  path?: string;
  domain?: string;
  maxAge?: number;
  secure?: boolean;
  httpOnly?: boolean;
  sameSite?: "Strict" | "Lax" | "None";
}

export function createSetCookieHeader({
  name,
  value,
  options = {},
}: {
  name: string;
  value: string;
  options: CookieOptions;
}): string {
  const { path = "/", domain, maxAge, secure = false, httpOnly = false, sameSite = "Lax" } = options;

  let cookie = `${name}=${encodeURIComponent(value)}; Path=${path}`;
  if (domain) cookie += `; Domain=${domain}`;
  if (maxAge) cookie += `; Max-Age=${maxAge}`;
  if (secure) cookie += `; Secure`;
  if (httpOnly) cookie += `; HttpOnly`;
  if (sameSite) cookie += `; SameSite=${sameSite}`;

  return cookie;
}

export function deleteCookie(name: string, options: CookieOptions = {}): string {
  return createSetCookieHeader({ name, value: "", options: { ...options, maxAge: 0 } });
}

export function serializeCookies(cookies: RequestCookies): string {
  return cookies.getAll().map(({ name, value }) => `${name}=${value}`).join('; ')
}