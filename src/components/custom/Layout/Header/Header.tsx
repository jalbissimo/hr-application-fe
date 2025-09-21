import {signIn} from 'next-auth/react';
import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import IconButton from '@mui/material/IconButton';
import Toolbar from '@mui/material/Toolbar';
import Menu from '@mui/icons-material/Menu';
import HeaderTitle from './HeaderTitle';
import UserDetails from "@custom/Layout/Header/UserDetails";
import SignIn from "@custom/Layout/Header/SignIn";


type HeaderProps = {
    handleDrawer: any;
    session: any;
};

const DrawerButton = ({onClick}: { onClick: any }) => {
    return (
        <IconButton color="secondary" sx={{ml: 2, mr: 2}} onClick={onClick} id="menu-button">
            <Menu/>
        </IconButton>
    );
};

export default function Header({handleDrawer, session}: HeaderProps) {
    const doSignIn = () => signIn('oauth', undefined, {prompt: 'login'}).finally();

    return (
        <AppBar position="fixed" sx={{backgroundColor: 'whiteSmoke', zIndex: (theme) => theme.zIndex.drawer + 1}}>
            <Toolbar>
                <HeaderTitle/>
                {session ? <DrawerButton onClick={handleDrawer}/> : null}
                <Box component="div" sx={{flexGrow: 1}}/>
                {session ? <UserDetails user={session.user}/> : <SignIn onClick={doSignIn}/>}
            </Toolbar>
        </AppBar>
    );
}
