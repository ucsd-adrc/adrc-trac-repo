import * as cheerio from "cheerio";
import { NextResponse } from "next/server";
import { createSetCookieHeader, serializeCookies } from "./cookies";
import { RequestCookies } from "next/dist/compiled/@edge-runtime/cookies";

// Function to extract ADUSERNAME from Shibboleth response
async function extractADUser(json: any): Promise<string> {
    const username =
        json.attributes?.find((attribute: { name: string; values: string[] }) => attribute.name === "ADUSERNAME")
            ?.values[0] ?? "no_name_returned";
    return 'testing_body';
}

export async function forwardShibbolethRequest(response: Response): Promise<NextResponse> {
    // ## Extract info from Shibboleth response
    const body = await response.text();

    // ## Modify Shibboleth response body and set cookies before sending back to host
    const updatedBody = body.replace(/adrc-http/g, 'localhost/api')

    console.log(body)

    return new NextResponse(updatedBody, {
        status: response.status,
        headers: response.headers
    })
}

export async function processShibbolethRequest(response: Response): Promise<Response> {
    const AdUser = await extractADUser(response);
    response.headers.append(
        "Set-Cookie",
        createSetCookieHeader({
            name: "X_aduser",
            value: AdUser,
            options: {
                httpOnly: true, // Secure, not accessible to JavaScript
                sameSite: "None",
                secure: true, // Only over HTTPS
                path: "/", // Accessible across the whole site
            },
        }),
    );

    return response
}

export async function proxyShibbolethRequest(response: Response, cookies: RequestCookies): Promise<NextResponse> {
    const { headers } = response
    const html = await response.text()

    console.log(JSON.stringify(Object.fromEntries(headers.entries()), undefined, 2))
    console.log(html)
    console.log()

    const $ = cheerio.load(html)

    const form = $('form')
    if (!form) throw new Error('Form not found in response')

    const action = form.attr('action')
    const inputs = form.find('input');

    // Prepare POST data
    const postData = new URLSearchParams();
    inputs.each((_, input) => {
        const name = $(input).attr('name');
        const value = $(input).attr('value');
        if (name) postData.append(name, value!);
    });
    const postHeaders = new Headers({
        "accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
        "accept-language": "en-US,en;q=0.9",
        "cache-control": "max-age=0",
        "content-type": "application/x-www-form-urlencoded",
        "cookie": serializeCookies(cookies),
        "upgrade-insecure-requests": "1",
        "Referer": "https://a4-test.ucsd.edu/",
        "Referrer-Policy": "strict-origin-when-cross-origin"
    })

    console.log('Extracted POST Data:', postData.toString());
    console.log('Form Action URL:', action);
    console.log('POST headers:', JSON.stringify(Object.fromEntries(postHeaders.entries()), undefined, 2))

    // Make the POST request to the form's action URL
    const postResponse = await fetch(action!, {
        method: 'POST',
        headers: postHeaders,
        body: postData.toString(),
    }).catch(err => {
        console.log(`\nFAILED FETCH: ${JSON.stringify(err)}`)
        return NextResponse.json({
            status: 500,
            ...err
        })
        return new Response("", {
            status: 500,
            statusText: "middleware encountered error during fetch"
        })
    });

    // Forward the response from the POST request back to the client
    const finalBody = await postResponse.text();
    return new NextResponse(finalBody, {
        status: postResponse.status,
        headers: postResponse.headers,
    });
}
