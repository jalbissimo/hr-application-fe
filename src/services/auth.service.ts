import axios from 'axios';
import type {JWT} from 'next-auth/jwt';

const BASE_URL = process.env.AUTH_BASE_URL;

const AuthInstance = async (token: JWT) => {
    const instance = axios.create({
        baseURL: BASE_URL,
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        }
    });


    console.info(`Instance was created for user:[${token.sub}]`);

    return instance;
};

export const AuthService = {
    async refreshToken(token: any) {
        const body = new URLSearchParams({
            client_id: process.env.AUTH_CLIENT_ID,
            client_secret: process.env.AUTH_CLIENT_SECRET,
            grant_type: 'refresh_token',
            refresh_token: token.refreshToken
        });

        return AuthInstance(token).then((instance) => instance.post('/token', body));
    },
    async signOut(token: any) {
        const params = new URLSearchParams({
            post_logout_redirect_uri: process.env.NEXTAUTH_URL,
            id_token_hint: token.idToken
        });

        return AuthInstance(token).then((instance) => instance.get(`/logout?${params}`));
    }
};
