import {AuthService} from '@services/auth.service';
import type {SessionStrategy} from 'next-auth';
import type {JWT} from 'next-auth/jwt';
import Keycloak from 'next-auth/providers/keycloak';

export const SESSION_MAX_AGE = 10 * 60; // 10 min
export const TOKEN_MAX_AGE = 10 * 60; // 10 min

export const authOptions = () => ({
    // List of Authentication Providers
    providers: [
        Keycloak({
            id: 'oauth',
            clientId: process.env.AUTH_CLIENT_ID,
            clientSecret: process.env.AUTH_CLIENT_SECRET,
            issuer: process.env.AUTH_ISSUER
        })
    ],

    // The secret should be set to a reasonably long random string.
    // It is used to sign cookies and to sign and encrypt JSON Web Tokens, unless
    // a separate secret is defined explicitly for encrypting the JWT.
    secret: process.env.NEXTAUTH_SECRET,

    // https://next-auth.js.org/configuration/options#session
    session: {
        // Choose how you want to save the user session.
        // The default is `"jwt"`, an encrypted JWT (JWE) stored in the session cookie.
        strategy: 'jwt' as SessionStrategy,
        // Seconds - How long until an idle session expires and is no longer valid.
        // This value can be checked in browser as 'Expires/Max-age' field for 'next-auth.session-token' cookies.
        maxAge: SESSION_MAX_AGE
    },

    // JSON Web tokens are only used for sessions if the `strategy: 'jwt'` session
    // https://next-auth.js.org/configuration/options#jwt
    jwt: {
        // The maximum age of the NextAuth.js issued JWT in seconds.
        maxAge: TOKEN_MAX_AGE
    },

    // You can define custom pages to override the built-in pages.
    // The routes shown here are the default URLs that will be used when a custom
    // pages is not specified for that route.
    // https://next-auth.js.org/configuration/options#pages
    pages: {
        // signIn: '/api/auth/signIn',  // Displays signIn buttons
        // signOut: '/api/auth/signOut', // Displays form with sign out button
        // error: '/api/auth/error', // Error code passed in query string as ?error=
        // verifyRequest: '/api/auth/verify-request', // Used for check email page
        // newUser: null // If set, new users will be directed here on first sign in
    },

    // Callbacks are asynchronous functions you can use to control what happens
    // when an action is performed.
    // https://next-auth.js.org/configuration/options#callbacks
    callbacks: {
        async signIn({profile, account}: any) {
            console.debug(`Sign in Profile [${JSON.stringify(profile)}]`);

            const hasAccess = profile.roles?.includes(process.env.AUTH_CLIENT_ROLE);

            if (!hasAccess) {
                console.error(`User [${profile.name}] does not have access to the aplication!`);
                const token = {sub: account.providerAccountId, idToken: account.id_token};

                await AuthService.signOut(token);
                console.debug(`User [${profile.name}] was signed out!`);
            }

            return !!hasAccess;
        },
        async session({session, token}: any) {
            if (token) {
                session.accessToken = token.accessToken;
                session.username = token.username;

                const expireInMillis = token.accessTokenExpires as number;
                const expiresAt = new Date(expireInMillis).toISOString();
                const expireInSeconds = (expireInMillis - new Date().getTime()) / 1000;
                console.debug(`Access token is valid until [${expiresAt}], expire in ${expireInSeconds} sec.`);
                console.debug('Session was checked and updated with accessToken and permissions.');
            } else {
                console.debug('Token not found or expired');
            }

            return session;
        },
        async jwt({token, user, account, trigger, session}) {
            //will be triggered whenever update() method is used
            //token will be updated with the session object given as param in update() method
            if (trigger === 'update' && session?.clientId) {
                token.clientId = session.clientId;
                return token;
            }

            // only after first login account and user are not null.
            // this is trigger to save first time accessToken and refreshToken
            if (account && user) {
                return {
                    ...token,
                    username: user.preferred_username,
                    accessToken: account.access_token,
                    accessTokenExpires: account.expires_at * 1000,
                    refreshToken: account.refresh_token,
                    idToken: account.id_token
                };
            }

            if (token) {
                const expireInMillis = token.accessTokenExpires as number;
                // return previous token if the access token has not expired yet
                if (expireInMillis > new Date().getTime()) {
                    return token;
                }

                // if accessToken is expired it will be refreshed
                if (token.refreshToken) {
                    const expireAt = new Date(expireInMillis).toISOString();
                    console.debug(`Access token has expired at [${expireAt}], start refresh token.`);

                    try {
                        return await refreshAccessToken(token);
                    } catch (error) {
                        console.error('Token cannot be refreshed! Session will be terminated.');
                        throw new Error('Token cannot be refreshed!');
                    }
                }
            }

            console.error('Session token does not contain a valid token!');
            return null;
        },
        async redirect({url, baseUrl}) {
            if (!url.startsWith(baseUrl)) {
                console.warn(`Invalid URL [${url}]. Redirecting to default URL [${baseUrl}]`);
                return Promise.resolve(baseUrl);
            }

            return Promise.resolve(url);
        }
    },

    // Events are asynchronous functions that do not return a response, they are useful for audit logging.
    // https://next-auth.js.org/configuration/options#events
    events: {
        async signOut({token}) {
            await AuthService.signOut(token);
        }
    },

    // Enable debug messages in the console if you are having problems
    debug: false
});

export async function refreshAccessToken(token: any): Promise<JWT> {
    const response = await AuthService.refreshToken(token);
    const data = response.data;
    const refreshExpireIn = data.refresh_expires_in;

    if (refreshExpireIn < SESSION_MAX_AGE) {
        console.warn(
            `Refresh expires in [${refreshExpireIn}] is less then session max age [${SESSION_MAX_AGE}]!`
        );
    }

    const expireAtMillis = new Date().getTime() + data.expires_in * 10000;
    const expireAt = new Date(expireAtMillis).toISOString();
    const accessToken = data.access_token;

    console.debug(`Token was refreshed, will expire on [${expireAt}]`);

    return {
        ...token,
        accessToken,
        accessTokenExpires: expireAtMillis,
        refreshToken: data.refresh_token ?? token.refreshToken,
        idToken: data.id_token ?? token.idToken
    };
}
