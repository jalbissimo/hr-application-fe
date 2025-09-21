import axios, {type AxiosInstance, type AxiosRequestConfig} from 'axios';
import {getToken} from 'next-auth/jwt';
import type {NextRequest} from 'next/server';

const secret = process.env.NEXTAUTH_SECRET;
const BASE_URL = process.env.NB_BASE_URL;

export async function NorthboundInstanceToken(token) {
    const instance = axios.create({
        baseURL: BASE_URL,
        headers: {
            Authorization: `Bearer ${token.accessToken}`,
        }
    });

    console.info(`Instance was created for user:[${token.sub}]`);

    return instance;
}

export async function NorthboundInstance(req) {
    const token = await getToken({req, secret});
    return NorthboundInstanceToken(token);
}

export const NorthboundProxy = {
    async get(path: string, req: NextRequest) {
        return await NorthboundInstance(req).then((instance: AxiosInstance) =>
            instance.get(path, {params: req.nextUrl.searchParams})
        );
    },
    async post(path: string, req: NextRequest, formData?: FormData, config?: AxiosRequestConfig) {
        const body = await req.json().catch(() => formData ?? null);

        return await NorthboundInstance(req).then((instance: AxiosInstance) =>
            instance.post(path, body, {params: req.nextUrl.searchParams, ...config})
        );
    },
    async put(path: string, req: NextRequest) {
        const body = await req.json().catch(() => null);

        return await NorthboundInstance(req).then((instance: AxiosInstance) =>
            instance.put(path, body, {params: req.nextUrl.searchParams})
        );
    },
    async delete(path: string, req: NextRequest) {
        const body = await req.json().catch(() => null);

        return await NorthboundInstance(req).then((instance: AxiosInstance) =>
            instance.delete(path, {params: req.nextUrl.searchParams, data: body})
        );
    }
};
