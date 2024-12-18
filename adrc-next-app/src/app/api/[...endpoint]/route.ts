import { cookies } from "next/dist/client/components/headers";
import { NextRequest, NextResponse } from "next/server";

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
    return `${process.env.SERVER_SIDE_FETCH_URL}${pathname.replace(/^\/api/, '')}?${searchParams}`;
}

export async function GET(request: NextRequest) {
    const targetUrl = resolveURL(request);

    const res = await fetch(targetUrl, {
        method: 'GET',
        headers: {
            ...Object.fromEntries(request.headers),
        },
    });

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
}

export async function POST(request: NextRequest) {
  try {
    console.log("Incoming request URL:", request.url);
    console.log("Incoming request headers:", Object.fromEntries(request.headers));

    const requestBody = await request.text();
    console.log("Incoming request body:", requestBody);

    const targetUrl = resolveURL(request);
    console.log("Target URL for POST request:", targetUrl);

    const res = await fetch(targetUrl, {
      method: "POST",
      headers: {
        ...Object.fromEntries(request.headers),
      },
      body: requestBody,
    });

    console.log("Response status from target URL:", res.status);
    console.log("Response headers from target URL:", Object.fromEntries(res.headers));

    if (!res.ok) {
      const errorData = await res.text();
      console.log("Error details from external API:", errorData || "No details provided");

      return NextResponse.json(
        { error: "External API Error", details: errorData || "No details provided by the API" },
        { status: res.status },
      );
    }

    const responseData = await res.json();
    console.log("Response data from target URL:", responseData);

    return NextResponse.json(responseData, { status: res.status });
  } catch (error) {

    if (error instanceof Error) {
      console.error("Error in POST handler:", error.message);
      console.error("Stack trace:", error.stack);

      return NextResponse.json(
        { error: "Internal Server Error", message: error.message, stack: error.stack },
        { status: 500 },
      );
    } else {
      console.error("Unknown error in POST handler:", error);
      return NextResponse.json({ error: "Unknown Error" }, { status: 500 });
    }
  }
}

export async function PATCH(request: NextRequest) {
    const targetUrl = resolveURL(request);

    const res = await fetch(targetUrl, {
        method: 'PATCH',
        headers: {
            ...Object.fromEntries(request.headers),
        },
        body: await request.text()
    });

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
}

export async function DELETE(request: NextRequest) {
    try {
        const { pathname } = new URL(request.url);
        if (/^\/api\/logout$/.test(pathname)) {
            LogOut()
            return NextResponse.json({ msg: "Successfully cleared cookies" }, { status: 200 })
        }
    } catch (error) {
        return NextResponse.json({ error: error }, { status: 500 })
    }

    const targetUrl = resolveURL(request);

    const res = await fetch(targetUrl, {
        method: 'DELETE',
        headers: {
            ...Object.fromEntries(request.headers),
        },
    });

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
}

function LogOut() {
    const cookiesStore = cookies()
    cookiesStore.getAll()
        .filter(({ name }) => /(_saml_idp)|(_shibsession_)/.test(name))
        .forEach((cookie) => cookiesStore.set({ ...cookie, expires: 0 }))
}