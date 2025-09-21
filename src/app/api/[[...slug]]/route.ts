import { NextRequest, NextResponse } from 'next/server';
import { NorthboundProxy } from '@services/northbound.instance';
import { getPath, RequestContext, withErrorHandler } from '@utils/route.utils';

export const GET = withErrorHandler(async (req: NextRequest, context: RequestContext) => {
  const path = getPath(context);
  const response = await NorthboundProxy.get(path, req);
  return NextResponse.json(response.data);
});

export const POST = withErrorHandler(async (req: NextRequest, context: RequestContext) => {
  const path = getPath(context);
  const formData = await req.formData().catch(() => undefined);
  const response = await NorthboundProxy.post(path, req, formData);
  return NextResponse.json(response.data);
});

export const PUT = withErrorHandler(async (req: NextRequest, context: RequestContext) => {
  const path = getPath(context);
  const response = await NorthboundProxy.put(path, req);
  return NextResponse.json(response.data);
});

export const DELETE = withErrorHandler(async (req: NextRequest, context: RequestContext) => {
  const path = getPath(context);
  const response = await NorthboundProxy.delete(path, req);
  return NextResponse.json(response.data);
});
