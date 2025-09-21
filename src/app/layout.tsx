import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import '../styles/globals.css';
import Layout from '@custom/Layout';
import SessionProvider from '@providers/SessionProvider';
import ThemeProvider from '@providers/ThemeProvider';
import ToastProvider from '@providers/ToastProvider';

export const metadata: Metadata = {
    title: 'HR Management System',
    description: 'HR Application UI'
};

export default function RootLayout({children}: Readonly<{ children: ReactNode }>) {
    return (
        <html lang="en">
        <body>
        <ThemeProvider>
            <SessionProvider>
                <Layout>{children}</Layout>
            </SessionProvider>
            <ToastProvider/>
        </ThemeProvider>
        </body>
        </html>
    );
}
