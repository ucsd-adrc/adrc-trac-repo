import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { parseCookies, createSetCookieHeader } from "@/lib/cookies";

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
    console.log("Forwarded Request Details:");
    console.log(JSON.stringify({ method, url, headers, cookies, body }, null, 2));
}

async function logResponse(response: NextResponse) {
    const { url, status, statusText } = response;
    const headers = Object.fromEntries(response.headers.entries());
    const cookies = response.cookies.getAll(); // Fetch all cookies

    // Try reading the body (if applicable)
    let body = null;
    try {
        body = await response.text(); // Parse body
    } catch (error) {
        body = "Could not parse body with response.text()";
    }

    // Log all request details
    console.log("Response Details:");
    console.log(JSON.stringify({ url, status, statusText, headers, cookies, body }, null, 2));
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
function resolveURL(request: NextRequest): string {
    const { pathname, searchParams } = new URL(request.url);
    const base_url = request.url.includes("Shibboleth") ? "https://adrc-http" : process.env.SERVER_SIDE_FETCH_URL;
    const resolved_url = `${base_url}${pathname.replace(/^\/api/, "")}?${searchParams}`;
    console.log(
        "middleware url resolution:",
        JSON.stringify({ url: request.url, nextURL: request.nextUrl, resolved_url }),
    );
    return resolved_url;
}

export async function middleware(request: NextRequest) {
    const { url } = request;
    console.log("Intercepting request for:", url);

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

        // 3. Special handling Shibboleth requests:
        // - intercept and extract ADUser from response
        // - set the global cookie so all other requests will have access to ADUser
        if (url.includes("Shibboleth")) {
            const body = await response.text();

            console.log(`Replacing ${body.search(/adrc-http/)} with localhost`)
            const updatedBody = body.replace(/adrc-http/g, "localhost/api")
            console.log(`Updated Shibboleth response: ${updatedBody}`)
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
