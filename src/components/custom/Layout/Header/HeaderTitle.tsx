import Link from 'next/link';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

const classes = {
    title: {
        color: 'secondary.main',
        userSelect: 'none',
        fontWeight: 'bold',
        fontSize: '1rem',
        display: 'flex',
        alignItems: 'center',
        lineHeight: '35px'
    },
    logoContainer: {
        display: 'flex',
        minWidth: '200px',
        paddingLeft: 1,
        '&:hover': {
            cursor: 'pointer'
        }
    }
};

export default function HeaderTitle() {
    return (
        <Link href={'/'} style={{textDecoration: 'none'}}>
            <Box sx={classes.logoContainer}>
                <Typography variant="h6" sx={classes.title}>
                    HR Management UI
                </Typography>
            </Box>
        </Link>
    );
}
