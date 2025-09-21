import { authOptions } from '@utils/auth.utils';
import NextAuth from 'next-auth';
import type { NextRequest } from 'next/server';

const handler = async (req: NextRequest, _) => NextAuth(req, _, authOptions());

export { handler as GET, handler as POST };
