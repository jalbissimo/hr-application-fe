'use client';
import { SessionProvider as ASessionProvider } from 'next-auth/react';
import type { ReactNode } from 'react';

const SESSION_REFETCH_INTERVAL = 60; //1 min

export default function SessionProvider({ children }: Readonly<{ children: ReactNode }>) {
  return <ASessionProvider refetchInterval={SESSION_REFETCH_INTERVAL}>{children}</ASessionProvider>;
}
