import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Function to fetch ADUSERNAME from Shibboleth session
async function fetchAdUsername(request: NextRequest): Promise<string> {
  const samlCookies = request.cookies
    .getAll()
    .filter((cookie) => cookie.name.startsWith("_saml") || cookie.name.startsWith("_shibsession"));
  const cookieHeader = samlCookies.map(({ name, value }) => `${name}=${value}`).join("; ");
  console.log("Forwarding SAML cookies:", cookieHeader);

  const response = await fetch("https://adrc-http/Shibboleth.sso/Session", {
    mode: "no-cors",
    cache: "no-store",
    headers: {
      Cookie: cookieHeader,
    },
  });

  if (response.ok && response.status === 200) {
    const json = await response.json();
    console.log(`Received Shibboleth response: ${JSON.stringify(json)}`);
    const username =
      json.attributes?.find((attribute: { name: string; values: string[] }) => attribute.name === "ADUSERNAME")
        ?.values[0] ?? "";
    return username;
  } else {
    throw new Error(`Failed to retrieve Shibboleth Session. [${response.status}] code: ${response.statusText}`);
  }
}

async function logRoute(request: NextRequest) {
  // Extract request details
  const { method, url } = request;
  const headers = Object.fromEntries(request.headers.entries());
  const cookies = request.cookies.getAll(); // Fetch all cookies

  // Try reading the body (if applicable)
  let body = null;
  if (method !== "GET" && method !== "HEAD") {
    try {
      body = await request.json(); // Parse JSON body
    } catch (error) {
      body = "Body not available or not JSON.";
    }
  }

  // Log all request details
  console.log("Incoming Request Details:");
  console.log(JSON.stringify({ method, url, headers, cookies, body }, null, 2));
}

export async function middleware(request: NextRequest) {
  logRoute(request);
  // 1. Retrieve ADUSERNAME (try cache first, otherwise fetch, throw if failed to fetch)
  let adUsername = request.cookies.get("ADUSERNAME")?.value || "";
  console.log("Middleware - checking ADUSERNAME cookie: ", adUsername);

  if (!adUsername) {
    try {
      console.log("Middleware re-fetching shibboleth data to retrieve ADUSERNAME");
      adUsername = await fetchAdUsername(request);
    } catch (error) {
      console.log("Middleware error encountered:", error);
      return NextResponse.json({ error: "Failed to fetch ADUSERNAME" }, { status: 500 });
    }
  }

  // 2. Prepare to forward request by
  // - appending internal X_aduser header
  // - resolving URL
  request.headers.set("X_aduser", adUsername);

  const response = NextResponse.next({ request });
  response.cookies.set({
    name: "ADUSERNAME",
    value: adUsername,
    httpOnly: true, // Secure, not accessible to JavaScript
    sameSite: "strict", // Prevent CSRF attacks
    secure: true, // Only over HTTPS
    path: "/", // Accessible across the whole site
  });

  return response;
}

// Apply middleware to all API routes
export const config = {
  matcher: ["/api/:path*"], // Apply to all API routes
};
