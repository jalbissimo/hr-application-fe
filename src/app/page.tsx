import { Alert } from '@mui/material';
import useTranslation from 'next-translate/useTranslation';

export default function Home() {
  const { t } = useTranslation();
  return <Alert severity="success">{t('message-welcome')}</Alert>;
}
