'use client';


import Box from '@mui/material/Box';
import ReactQueryProvider from '@providers/ReactQueryProvider';
import {useSession} from 'next-auth/react';
import {type ReactNode, useEffect, useState} from 'react';
import {SideBar} from './SideBar/SideBar';
import Header from "@custom/Layout/Header/Header";
import DrawerGap from "@custom/Layout/SideBar/DrawerGap";
import SignInMessage from "@custom/Layout/SignInMessage";

const classes = {
    layout: {display: 'flex', overflowY: 'hidden', maxHeight: '100vh'},
    main: {flexGrow: 1},
    pageContent: {p: 1, overflowY: 'auto', maxHeight: '92vh'}
};

export default function Layout({children}: Readonly<{ children: ReactNode }>) {
    const {data: session, status}: any = useSession();
    const [drawer, setDrawer] = useState(true);

    useEffect(() => {
        const drawerState = localStorage.getItem('drawerState');
        if (drawerState) {
            setDrawer(drawerState === 'true');
        }
    }, []);

    const handleDrawer = () => {
        setDrawer(!drawer);
        localStorage.setItem('drawerState', String(!drawer));
    };

    if (status === 'loading' && !session?.clientId) return null;

    return (
        <Box sx={classes.layout}>
            <Header handleDrawer={handleDrawer} session={session}/>
            {session && <SideBar open={drawer}/>}
            <Box component="main" sx={classes.main}>
                <DrawerGap/>
                <Box component="div" sx={classes.pageContent}>
                    {session ? <ReactQueryProvider>{children}</ReactQueryProvider> : <SignInMessage/>}
                </Box>
            </Box>
        </Box>
    );
}
