import {MutationCache, QueryCache, QueryClient, QueryClientProvider} from '@tanstack/react-query';
import Trans from 'next-translate/Trans';
import React from 'react';
import {toast} from 'react-toastify';

function handleDisplayError(error: any) {
    const {status} = error.response;

    if (404 === status) {
        toast(<Trans i18nKey="common:message-error-not-found"/>, {type: 'error'});
    } else {
        toast(<Trans i18nKey="common:message-error"/>, {type: 'error'});
    }
}

const client = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false,
            retry: 1,
            retryDelay: 5 * 10000
        }
    },
    queryCache: new QueryCache({
        onError: handleDisplayError
    }),
    mutationCache: new MutationCache({
        onError: handleDisplayError
    })
});

export default function ReactQueryProvider({children}: Readonly<{ children: React.ReactNode }>) {
    const [queryClient, _] = React.useState(client);
    return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
