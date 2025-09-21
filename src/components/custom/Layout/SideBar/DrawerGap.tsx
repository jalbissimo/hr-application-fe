import React from 'react';
import Box from '@mui/material/Box';

//This component is used to create a gap, so the page content will start below the toolbar
export default function DrawerGap() {
  return <Box sx={(theme) => theme.mixins.toolbar} />;
}
