import { NextResponse } from 'next/server';

export interface RequestContext {
  params: any;
}

export function getPath(context: RequestContext) {
  const { slug } = context.params;
  if (slug) {
    return `/${slug.length > 1 ? slug.join('/') : slug}`;
  }
  return '';
}

export function withErrorHandler(fn: any) {
  return async (request: any, ...args: any) => {
    try {
      return await fn(request, ...args);
    } catch (error: any) {
      const body = error?.message || null;
      return NextResponse.json(body, { status: error.cause });
    }
  };
}
