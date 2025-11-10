import Draggable from 'react-draggable';
import {Box, Dialog, DialogContent, DialogTitle, IconButton, Paper, useMediaQuery, useTheme} from '@mui/material';
import React, {useEffect, useState} from 'react';
import {makeStyles} from '@mui/styles';
import clsx from 'clsx';
import {Cancel, CloseFullscreen, OpenInFull} from '@mui/icons-material';
import {useDispatch, useSelector} from 'react-redux';
import {noop} from "lodash";
import { UserSettingActionTypes } from '../../redux/reducers/userSettingReducer';


// import {colors} from '../../../theme/constants';

export const useStyles = makeStyles((theme) => ({
    dialog: {
        '&.windowed': {
            maxHeight: '77vh',
            '& .MuiDialog-paper': {
                maxWidth: 'clamp(300px, 80vw, 1000px)',
            }
        },
        '& .titleBar': {
            backgroundColor: 'lightblue'
            //  colors.secondaryLight
             ,
            // padding: theme.spacing(0.5, 2),
            padding: '4px 16px',
            cursor: 'pointer'
        },
        '& .content': {
            // marginTop: theme.spacing(2),
            marginTop: '16px',
            minWidth: '300px'
        },
        '& .titleBarButtons': {
            position: 'absolute',

            // top: theme.spacing(0.5),
            top: '4px'
        },
        '& .closeButton': {
            right: 10,
            '&::before': {
                content: '""',
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: '20px',
                height: '20px',
                transform: 'translate(-50%, -50%)',
                backgroundColor: 'white',
                borderRadius: '50%'
            }
        },
        '& .windowButton': {
            right: 50,
        }
    }
}))

function DraggablePaperComponent(props: any) {

    const dispatch = useDispatch()
    const isFSTrigger = useSelector((state: any) => state.userSettingReducer.draggableDialogTrigger)
    const [dragPosition, setDragPosition] = useState({x: 0, y: 0})

    useEffect(() => {
        if (isFSTrigger) {
            setDragPosition({x: 0, y: 0})
            dispatch({ type: UserSettingActionTypes.ChangeDraggableDialogFS, payload: false })
        }
    }, [isFSTrigger])

    return (
        <Draggable
            handle='.draggableHandle'
            cancel={'[class*="MuiDialogContent-root"]'}
            position={dragPosition}
            onDrag={(e, ui) => {
                setDragPosition({x: ui.x, y: ui.y})
            }}
        >
            <Paper {...props}/>
        </Draggable>
    )
}

interface Props {
    title: string
    open: boolean
    onClose: Function
    isLoaded: Boolean
    children: any
    isFullscreen?: any
    isFS: boolean
    fSHash: boolean


}


const DraggableDialog: React.FC<Props> = ({ title, open, onClose, isLoaded=true, children, isFullscreen=noop, isFS, fSHash, }) => {

    const dispatch = useDispatch()
    const classes = useStyles()
    const theme = useTheme()

    const [forceFS, setForceFS] = useState(false)
    const fullScreen = useMediaQuery(theme.breakpoints.down('sm'))

    useEffect(() => {
        setForceFS(isFS)
    }, [fSHash])

    useEffect(() => {
        if (forceFS || fullScreen) {
            dispatch({ type: UserSettingActionTypes.ChangeDraggableDialogFS, payload: true })
        }
        isFullscreen(forceFS)
    }, [forceFS, fullScreen])

    return (
        <Dialog
            className={clsx(classes.dialog, {'windowed': !(fullScreen || forceFS)})} disableScrollLock
            fullScreen={forceFS || fullScreen} open={open} onClose={() => onClose}
            PaperComponent={DraggablePaperComponent}>
            {
                isLoaded &&
                <>
                    {
                        // mobile view don't need this
                        !fullScreen &&
                        <Box component="div" className='titleBarButtons windowButton'>
                            <IconButton color='primary'
                                        size='small'
                                        component='span'
                                        onClick={() => setForceFS(!forceFS)}>
                                { forceFS
                                    ? <CloseFullscreen className='button' />
                                    : <OpenInFull className='button'/>
                                }
                            </IconButton>
                        </Box>
                    }
                    <Box component="div" className='titleBarButtons closeButton'>
                        <IconButton color='primary'
                                    size='small'
                                    component='span'
                                    onClick={() => onClose()}>
                            <Cancel className='button'/>
                        </IconButton>
                    </Box>
                    <DialogTitle className={clsx('titleBar', {
                        'draggableHandle': !fullScreen
                    })}>
                        {title}
                    </DialogTitle>
                    <DialogContent className='content'>
                        {children}
                    </DialogContent>
                </>
            }
        </Dialog>
    )
}

export default DraggableDialog
