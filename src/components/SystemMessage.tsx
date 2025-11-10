import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import MuiAlert from '@mui/material/Alert';
import { makeStyles } from "@mui/styles";
import { Snackbar } from '@mui/material';
import { SnackbarProvider, useSnackbar } from "notistack";


function Alert(props: any) {
    return <MuiAlert elevation={6} variant="filled" {...props} />;
}


const useStyles = makeStyles(() => ({
    root: {
        // width: '100%',
        '& > * + *': {
            marginTop: "2rem",
        },
    },
}));

const SystemMessage = () => {

    const message = useSelector((state: any) => state?.messageReducer?.message)
    const errorMessage = useSelector((state: any) => state?.messageReducer?.errorMessage)
    const isSuccessMessage = useSelector((state: any) => state?.messageReducer?.isSuccessMessage)


    const classes = useStyles();
    const [open, setOpen] = useState(true);
    const { enqueueSnackbar } = useSnackbar();

 

    useEffect(() => {
        setOpen(true)
    },[message, isSuccessMessage])

    const handleClose = (event: React.SyntheticEvent | Event, reason?: string) => {
        if (reason === 'clickaway') {
            setOpen(false);
            return;
        }

        setOpen(false);
    };



    const renderError = () => <Snackbar open={open} classes={{ root: classes.root }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }} sx={{ '& .MuiPaper-root': { backgroundColor: `${isSuccessMessage ? `green` : `red`}`, marginBottom: '10px' } }}
        autoHideDuration={5000}
        onClose={handleClose}
        message={isSuccessMessage ? message[message.length - 1] : errorMessage[errorMessage.length - 1]} />


    return (

        <>
            {(isSuccessMessage ?  message.length > 0 : errorMessage.length > 0) && <SnackbarProvider maxSnack={3}>
                <div style={{ zIndex: 10000 }}>

                    {/* {renderCenter()} */}

                    {renderError()}

                </div>
            </SnackbarProvider>}
        </>

    );
}


export default SystemMessage
