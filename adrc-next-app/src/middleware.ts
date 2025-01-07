import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { parseCookies, createSetCookieHeader } from "@/lib/cookies";
import { ADUSER_DEFAULT, ADUSER_HEADER } from "./app/constants";

// Function to extract ADUSERNAME from Shibboleth response
async function extractADUser(response: Response): Promise<string> {
    const { url } = response;
    const headers = Object.fromEntries(response.headers.entries());
    const cookies = parseCookies(response.headers.get("cookie") ?? "");

    console.log("Shib response details:");
    console.log(JSON.stringify({ url, headers, cookies }));

    if (response.ok && response.status === 200) {
        const body = await response.text();

        body.replace(/(?<=value="https&#58;\/\/).*(?=\/Shibboleth)/, "localhost")
        console.log(`Received Shibboleth response: ${body}`)
        // const json = await response.json();
        // console.log(`Received Shibboleth response: ${JSON.stringify(json)}`);
        // const username =
        //     json.attributes?.find((attribute: { name: string; values: string[] }) => attribute.name === "ADUSERNAME")
        //         ?.values[0] ?? "no_name_returned";
        return 'testing_body';
    } else {
        console.log(`Failed to retrieve Shibboleth Session. [${response.status}] code: ${response.statusText}`);
        return "failed_fetch";
    }
}

async function logRequest(request: NextRequest) {
    // Toggle verbosity of logging
    const logHeaders = false;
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
    const { url, method, headers, cookies } = request;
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

    // ## Reroute request to appropriate destination after processing
    const response = await fetch(modifiedRequest)

    // ## Log response for debugging
    logResponse(response)

    // ## Early exit unless handling additional processing for Shibboleth responses
    if (!url.includes("Shibboleth")) { return response }

    // ## Extract info from Shibboleth response
    const body = await response.text();

    // ## Modify Shibboleth response body and set cookies before sending back to host
    const updatedBody = body.replace(/adrc-http/g, 'localhost')

    console.log(body)

    return new NextResponse(updatedBody, {
        status: response.status,
        headers: response.headers
    })
}

export async function old_middleware(request: NextRequest) {
    const { url, method } = request;
    const text = await request.text()
    console.log(`\n\nIntercepting [${method}] request to [${url}] w/ body: \n${text}`);

    // 1. Retrieve ADUSERNAME from global cookies
    let X_aduser = request.cookies.get("X_aduser")?.value || "adrc_user";
    console.log("Middleware - checking X_aduser cookie: ", X_aduser);

    // 2. Before forwarding non-shibboleth requests, append internal X_aduser appended header
    const resolved_url = resolveURL(request);
    const headers = new Headers(request.headers);
    headers.set("X_aduser", X_aduser);
    headers.set("Host", "adrc-http")
    const modifiedRequest = new NextRequest(resolved_url, {
        method: request.method,
        headers,
        body: request.body,
    });

    // logRequest(modifiedRequest);
    try {
        console.log(process.env.NODE_EXTRA_CA_CERTS);
        const response = await fetch(modifiedRequest);
        const { status, statusText, url: resp_url } = response;
        console.log(JSON.stringify({ resolved_url, method: modifiedRequest.method, body: modifiedRequest.body }));
        console.log(JSON.stringify({ status, statusText, resp_url }));
        // logResponse(response);

        if (url.includes("SAML2")) {
            console.log("\n\n\nEncountered SAML2 response from IdP\n\n")
            return response;
        }

        // 3. Special handling Shibboleth requests:
        // - intercept and extract ADUser from response
        // - set the global cookie so all other requests will have access to ADUser
        if (url.includes("Shibboleth.sso/Session")) {
            const body = await response.text();

            console.log(`Replacing ${body.match(/adrc-http/)} with localhost`)
            const updatedBody = body.replace(/adrc-http/g, "localhost/api")
            // console.log(`Updated Shibboleth response: ${updatedBody}`)
            return new NextResponse(updatedBody, {
                status: response.status,
                headers: response.headers
            });

            X_aduser = await extractADUser(response);
            response.headers.append(
                "Set-Cookie",
                createSetCookieHeader({
                    name: "X_aduser",
                    value: X_aduser,
                    options: {
                        httpOnly: true, // Secure, not accessible to JavaScript
                        sameSite: "None",
                        secure: true, // Only over HTTPS
                        path: "/", // Accessible across the whole site
                    },
                }),
            );
        }

        return response;
    } catch (error) {
        console.log("Fetch network error:", error);
        return NextResponse.error();
    }
}

// Apply middleware to all API routes
export const config = {
    matcher: ["/api/:path*"], // Apply to all API routes
};
