import {getToken} from 'next-auth/jwt';
import {type NextRequest, NextResponse} from 'next/server';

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

    return NextResponse.next();
}

export const config = {
    matcher: ['/dashboard'],
    runtime: 'experimental-edge',
    unstable_allowDynamic: [
        '**/lodash/**.js',
        '**/utils/auth.utils.ts',
    ]
};
