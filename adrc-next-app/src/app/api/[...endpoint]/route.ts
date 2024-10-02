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
    const targetUrl = resolveURL(request);

    const res = await fetch(targetUrl, {
        method: 'POST',
        headers: {
            ...Object.fromEntries(request.headers),
        },
        body: await request.text()
    });

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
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