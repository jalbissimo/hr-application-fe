import { SESSION_MAX_AGE, TOKEN_MAX_AGE } from '@utils/auth.utils';
import axios from 'axios';
import { type JWT, encode } from 'next-auth/jwt';
import type { NextResponse } from 'next/server';

const NEXTAUTH_URL = process.env.NEXTAUTH_URL;
const NEXTAUTH_INTERNAL_URL = process.env.NEXTAUTH_INTERNAL_URL;
const NEXTAUTH_SECRET = process.env.NEXTAUTH_SECRET;
const SESSION_SECURE = NEXTAUTH_URL?.startsWith('https://') ?? false;
const COOKIE_MAX_CHUNK_SIZE = 3933;
const COOKIE_PREFIX = SESSION_SECURE ? '__Secure-' : '';
const COOKIE_SESSION_NAME = `${COOKIE_PREFIX}next-auth.session-token`;
const COOKIE_OPTIONS: any = {
  path: '/',
  sameSite: 'lax',
  httpOnly: true,
  secure: SESSION_SECURE,
  maxAge: SESSION_MAX_AGE
};

export async function refreshToken(token: JWT) {
  const response = await axios.post(`${NEXTAUTH_INTERNAL_URL}/api/auth/refresh`, { token });
  return response.data;
}

async function encodeSessionToken(newToken: JWT) {
  return await encode({
    secret: NEXTAUTH_SECRET,
    token: newToken,
    maxAge: TOKEN_MAX_AGE
  });
}

export async function updateCookies(request: any, response: NextResponse, newToken: JWT) {
  const sessionToken = await encodeSessionToken(newToken);

  const regex = new RegExp(`.{1, ${COOKIE_MAX_CHUNK_SIZE} }`, 'g');
  const tokenChunks = sessionToken.match(regex);

  if (tokenChunks) {
    tokenChunks.forEach((tokenChunk, index) => {
      request.cookies.set(`${COOKIE_SESSION_NAME}.${index}`, tokenChunk, COOKIE_OPTIONS);
      response.cookies.set(`${COOKIE_SESSION_NAME}.${index}`, tokenChunk, COOKIE_OPTIONS);
    });
  }
}
