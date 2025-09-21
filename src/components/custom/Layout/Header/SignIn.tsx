import React from 'react';
import useTranslation from 'next-translate/useTranslation';
import Button from '@mui/material/Button';
import AccountCircle from '@mui/icons-material/AccountCircle';

interface SignInProps {
    onClick: any;
}

const SignIn = ({onClick}: SignInProps) => {
    const {t} = useTranslation();
    return (
        <Button
            variant="outlined"
            color="secondary"
            startIcon={<AccountCircle/>}
            onClick={() => onClick()}
            name="SIGN_IN"
        >
            {t('button-sign-in')}
        </Button>
    );
};

export default SignIn;
