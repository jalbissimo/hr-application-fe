import React from 'react';
import useTranslation from 'next-translate/useTranslation';
import Alert from '@mui/material/Alert';

export default function SignInMessage() {
  const { t } = useTranslation();
  return <Alert severity="warning">{t('message-must-login')}</Alert>;
}
