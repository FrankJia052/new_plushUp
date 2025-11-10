import React from 'react';
import {
  Box,
  LinearProgress,
} from '@mui/material';
import {makeStyles} from '@mui/styles';

const useStyles = makeStyles((theme) => ({
  root: {
    alignItems: 'center',
    backgroundColor: 'transparent',
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    justifyContent: 'center',
    minHeight: '100%',
    // padding: theme.spacing(3),
    fontFamily: 'sans-serif',
  }
}));

interface Props {
    message: string
}

const LoadingScreen: React.FC<Props> = ({ message }) => {
  const classes = useStyles()

  return (
    <div className={classes.root}>
      <Box component="div" width="99%">
        {message}
        <LinearProgress />
      </Box>
    </div>
  );
}

export default LoadingScreen;