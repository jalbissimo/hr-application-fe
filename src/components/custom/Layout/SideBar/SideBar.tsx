import LibraryBooks from '@mui/icons-material/LibraryBooks';
import List from '@mui/material/List';
import useTranslation from 'next-translate/useTranslation';
import LinkItem from './LinkItem';
import CustomDrawer from "@custom/Layout/SideBar/CustomDrawer";

export function SideBar({open}) {
    const {t} = useTranslation();
    return (
        <CustomDrawer open={open}>
            <List>
                <LinkItem
                    text={t('title-dashboard-page')}
                    icon={<LibraryBooks/>}
                    href="/dashboard"
                    id="DASHBOARD"
                />
            </List>
        </CustomDrawer>
    );
}
