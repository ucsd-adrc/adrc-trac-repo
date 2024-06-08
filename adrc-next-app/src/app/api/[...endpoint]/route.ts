import { NextRequest, NextResponse } from "next/server";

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