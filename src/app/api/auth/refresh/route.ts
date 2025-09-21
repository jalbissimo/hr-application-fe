import { refreshAccessToken } from '@utils/auth.utils';
import { type NextRequest, NextResponse } from 'next/server';

export const POST = async (req: NextRequest) => {
  const data = await req.json();
  const response = await refreshAccessToken(data.token);
  return NextResponse.json(response);
};
