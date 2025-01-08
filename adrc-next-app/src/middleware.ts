import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { ADUSER_DEFAULT, ADUSER_HEADER } from "./app/constants";
import { forwardShibbolethRequest, proxyShibbolethRequest, processShibbolethRequest } from "./lib/shibboleth";

async function logRequest(request: NextRequest) {
    // Toggle verbosity of logging
    const logHeaders = true;
    const logCookies = false;
    const logBody = false;

    // Extract request details
    const { method, url } = request;
    const headers = Object.fromEntries(request.headers.entries());
    const cookies = request.cookies.getAll(); // Fetch all cookies

    // Conditionally log details
    console.log(`\nIntercepting [${method}] to [${url}]`)

    if (logHeaders) { console.log(JSON.stringify(headers)) }
    if (logCookies) { console.log(JSON.stringify(cookies)) }
    if (!logBody) { return }

    let body = null;
    try {
        body = await request.json(); // Parse JSON body
    } catch (error) {
        body = await request.text();
    }
    console.log(`${JSON.stringify(body, null, 2)}\n`)
}

async function logResponse(response: Response) {
    // Toggle verbosity of logging
    const logHeaders = false;
    const logBody = false;

    // Extract response details
    const { url, status, statusText } = response;
    const headers = Object.fromEntries(response.headers.entries());
    const cookies = response.headers.get('cookies'); // Fetch all cookies

    // Conditionally log details
    console.log(`\nIntercepting [${status}] for [${url}] [${statusText}]`)

    if (logHeaders) { console.log(JSON.stringify(headers)) }
    if (!logBody) { return }

    // Try reading the body (if applicable)
    let body = null;
    try {
        body = await response.json(); // Parse JSON body
    } catch (error) {
        body = await response.text();
    }
    console.log(`${JSON.stringify(body, null, 2)}\n`)
}

/**
 * Utility function used to forward the request to the API container over the
 * docker network.
 * - URL modified to replace "/api" w/ SERVER_SIDE_FETCH_URL (env var)
 * - retains endpoint
 * - retains search/url query params
 *
 * Independent GET/POST/PATCH/DELETEs will also
 * - retain headers
 * - retain request body/payload (if applicable)
 *
 * @param {NextRequest} request encapsulates the network request made
 * @returns
 */
function resolveURL(request: NextRequest): URL {
    // Extract info
    const { pathname, searchParams } = new URL(request.url);

    // Resolve new url components
    const base_url = request.url.includes("Shibboleth") ? "https://adrc-http" : process.env.SERVER_SIDE_FETCH_URL;
    const query_params = searchParams.size ? `?${searchParams}` : '';

    // Build url from components
    const resolved_url = `${base_url}${pathname.replace(/^\/api/, "")}${query_params}`

    // Log for debugging
    console.log(`\tResolved [${request.url}] to [${resolved_url}]`);

    // Return the fully formed resolved url
    return new URL(resolved_url);
}

export async function middleware(request: NextRequest) {
    // ## Extract info from intercepted request
    const { url, cookies } = request;
    let AdUser = cookies.get(ADUSER_HEADER)?.value || ADUSER_DEFAULT

    // ## Log request for debugging
    logRequest(request)
    // console.log(`Checking if CA CERTS added: ${process.env.NODE_EXTRA_CA_CERTS}`);

    // ## Modify request headers and resolve URL before sending to target
    const modifiedHeaders = new Headers(request.headers)

    modifiedHeaders.set('x-url', request.nextUrl.origin)
    modifiedHeaders.set(ADUSER_HEADER, AdUser)
    modifiedHeaders.set('Host', 'adrc-http')

    const modifiedRequest = new NextRequest(resolveURL(request), {
        method: request.method,
        headers: modifiedHeaders,
        body: request.body
    })
    console.log("Modified request headers:", JSON.stringify(Object.fromEntries(modifiedHeaders.entries()), undefined, 2))

    // ## Reroute request to appropriate destination after processing
    const response = await fetch(modifiedRequest).catch(err => new NextResponse(err))

    // ## Log response for debugging
    logResponse(response)

    // ## Early exit unless handling additional processing for Shibboleth responses
    if (!url.includes("Shibboleth")) { return response }

    return forwardShibbolethRequest(response)

    return proxyShibbolethRequest(response, cookies)

    processShibbolethRequest(response)
}

// Apply middleware to all API routes
export const config = {
    matcher: ["/api/:path*"], // Apply to all API routes
};
