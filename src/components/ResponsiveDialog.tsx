import React, {useEffect, useState} from 'react';
import {useTheme, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, useMediaQuery} from "@mui/material";
import PropTypes from "prop-types";

type ResponsiveDialogProps = {
    title: string
    content: string
    Buttons: any
    isOpen: boolean
    openHash: any
}

const ResponsiveDialog = ({title, content, Buttons, isOpen, openHash}: ResponsiveDialogProps) => {

    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down('xs'));
    const [open, setOpen] = useState(() => isOpen);
    const handleClose = () => {
        setOpen(false);
    }
    useEffect(() => {
        setOpen(isOpen);
    }, [isOpen, openHash])
    return (
        <Dialog fullScreen={fullScreen} open={open} onClose={handleClose} disableScrollLock>
            <DialogTitle id="responsive-dialog-title">{title}</DialogTitle>
            <DialogContent>
                <DialogContentText>
                    {content}
                </DialogContentText>
            </DialogContent>
            <DialogActions>
                {Buttons && (
                    Buttons.map((button: any) => (
                        <Button key={button.name} autoFocus onClick={() => {
                            if( typeof button.event === "function"){
                                button.event()
                            }
                            handleClose();
                        }} color="primary">
                            {button.name}
                        </Button>
                    ))
                )}
            </DialogActions>
        </Dialog>
    );
}
ResponsiveDialog.propTypes = {
    title: PropTypes.string.isRequired,
    content: PropTypes.string.isRequired,
    isOpen: PropTypes.bool.isRequired,
    openHash: PropTypes.string.isRequired,
    Buttons: PropTypes.arrayOf(PropTypes.shape({
        name: PropTypes.string.isRequired,
        event: PropTypes.func,
    }))
}

ResponsiveDialog.defaultProps = {
    Buttons:{
        name:'',
        event:()=>{}
    }
}
export default ResponsiveDialog;
