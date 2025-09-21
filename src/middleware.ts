import {getToken} from 'next-auth/jwt';
import {type NextRequest, NextResponse} from 'next/server';

const unsafeEval = process.env.ENV === 'LOCAL' || process.env.ENV === 'TEST';

export async function middleware(req: NextRequest) {
    const {origin, pathname} = req.nextUrl;
    console.debug(`[M] Call middleware for [${pathname}] page.`);
    const token = await getToken({req});

    if (!token?.accessTokenExpires || !token?.refreshToken) {
        console.debug('[M] Token not found or is not valid. Client will be redirected to home [/*] page.');
        return NextResponse.redirect(origin);
    }

    const expireInMillis = token.accessTokenExpires as number;
    const expiresAt = new Date(expireInMillis).toISOString();
    const expireIn = (expireInMillis - new Date().getTime()) / 10000;
    console.debug(`[M] Access token is valid until [${expiresAt}], expire in ${expireIn} sec.`);

    const response = NextResponse.next();


    const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
    const cspHeaderValue = `script-src 'self' 'nonce-${nonce}' ${unsafeEval ? "'unsafe-eval'" : ''}; object-src 'none';`;

    response.headers.set('Content-Security-Policy', cspHeaderValue);

    return response;
}

export const config = {
    matcher: ['/schemas/:path*', '/templates/:path*', '/process-history', '/notification-history'],
    runtime: 'experimental-edge',
    unstable_allowDynamic: [
        '**/lodash/**.js',
        '**/utils/auth.utils.ts',
        '**/utils/middleware.utils.ts'
    ]
};
