import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    const { pathname, searchParams } = new URL(request.url);
    const targetUrl = `${process.env.SERVER_SIDE_FETCH_URL}${pathname.replace('/api', '')}?${searchParams}`;

    const res = await fetch(targetUrl, {
        method: 'GET',
        headers: {
            ...Object.fromEntries(request.headers),
        },
    });

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
}