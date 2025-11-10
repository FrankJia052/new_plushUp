
import { NextPage } from 'next';
import { useEffect, useState } from 'react';
import MiniDrawer from "../../src/layout/Layout";
import { useDispatch, useSelector } from 'react-redux';
import { Box, Fade, IconButton, Tooltip, Modal, Grid, FormControl, FormLabel, TextField, InputLabel, debounce, Button } from '@mui/material';
import ModeEditOutlineIcon from '@mui/icons-material/ModeEditOutline';
import DataGridPremiumDemo from 'components/DatagridPremium';
import DraggableDialog from 'components/DraggableDialog';
import LoadingScreen from 'components/LoadingScreen';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import BlockIcon from '@mui/icons-material/Block';
import * as yup from 'yup';
import EditPrize from 'components/EditPrize';
import SearchBar from 'components/SearchBar';
import Image from 'next/image'
import { useRouter } from 'next/router';
import { fetchAllPrizeOnSuccess, fetchOnePrizeById } from '../../redux/actions/prizeActions';
import { sendErrorMessage, sendSuccessMessage } from '../../redux/actions/messageActions';
import { disableOneAnnouncementById, enableOneAnnouncementById, fetchAllAnnouncementOnSuccess, fetchOneAnnouncementById } from '../../redux/actions/announcementActions';
import { copyToClipboard } from 'utils/script';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { makeStyles } from '@mui/styles';
import EditAnnouncement from 'components/EditAnnouncement';
import usePagination from 'hooks/usePagination';
import clsx from 'clsx';
import { fetchAllExtraReward } from '../../redux/actions/extraRewardActions';

import axios from "axios";



const schema = yup.object().shape({
    prizeName: yup.string().required(),
})

type FormData = yup.InferType<typeof schema>;

const useStyles = makeStyles({
    active: {
        backgroundColor: '#81B622'
    },
    inactive: {
        backgroundColor: '#B9B7BD'
    },
})



const Announcement: NextPage = () => {
    const isOpenDrawer = useSelector((state: any) => state.adminSettingReducer.isDrawerOpen)


    console.log(`isOpenDrawer===>`, isOpenDrawer)
    const classes = useStyles()

    const dispatch = useDispatch();


    // useEffect(() => {
    //     fetchAllAnnouncementOnSuccess(onSuccess, onError)(dispatch)
    // }, [dispatch])

    const router = useRouter()
    const [isLoaded, setIsLoaded] = useState(false)
    const [openAnnouncementModal, setOpenAnnouncementModal] = useState(false)

    const handleClickEdit = (id: any) => {
        setOpenAnnouncementModal(true)
        fetchOneAnnouncementById(id, (isSuccess: any) => {
            if (isSuccess) {
                setIsLoaded(true)
            }
        })(dispatch)
    }

    const currentAnnouncement = useSelector((state: any) => state?.announcementReducer?.currentAnnouncement)
    // console.log(`currentAnnouncement`, currentAnnouncement)

    const closeModal = () => {
        dispatch({ type: 'currentAnnouncement', payload: [] })
        setOpenAnnouncementModal(false)

        setIsLoaded(false)
    }



    const onSuccess = (msg: any) => {
        sendSuccessMessage(dispatch, msg)
    }

    const onError = (msg: any) => {
        sendErrorMessage(dispatch, msg)
    }

    const allAnnouncement = useSelector((state: any) => state?.announcementReducer?.allAnnouncement)

  


    const isFS = useSelector((state: any) => state.userSetting?.draggableDialogFS)
    const fSHash = useSelector((state: any) => state.userSetting?.draggableDialogFSHash)


    const [announcementRows, setAnnouncementRows] = useState([]);

    useEffect(() => {
        const newDisplayTable: any = [];
        allAnnouncement?.forEach((announcement: any) => {

            const newAnnouncement = {
                id: announcement._id,
                title: announcement.title,
                content: announcement.content,
                status: announcement.isActive
            }
            newDisplayTable.push(newAnnouncement);
        })
        setAnnouncementRows(newDisplayTable);
    }, [allAnnouncement])



    const announcementColumns = [
        { field: 'title', headerName: 'Announcement Title', width: 200, editable: false },
        {
            field: 'content', headerName: 'Announcement Content', width: 300, editable: false,
            renderCell: (params: any) => {
                return (
                    <div className="d-flex justify-content-between align-items-center" >
                        <Tooltip title="Copy">
                            <IconButton
                                onClick={() => copyToClipboard(dispatch, params.row.content)}
                            >
                                <ContentCopyIcon />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title={params.row.content}>
                            <div>{params.row.content}</div>
                        </Tooltip>

                    </div>
                )
            }
        },
        { field: 'id', headerName: 'Id', width: 300, editable: false },
        {
            field: 'status', headerName: 'Status', width: 200, editable: false,
            cellClassName: (params: any) => params.row.status ? classes.active : classes.inactive
        },
        {
            field: "actions",
            headerName: "Actions",
            sortable: false,
            width: 200,
            disableClickEventBubbling: false,
            renderCell: (params: any) => {
                return (
                    <div className="d-flex justify-content-between align-items-center" >


                        <Tooltip title="Enable">
                            <IconButton onClick={() => enableOneAnnouncementById(params.row.id, pagination.pageParams,onSuccess, onError)(dispatch)}>
                                <CheckCircleOutlineIcon />
                            </IconButton>
                        </Tooltip>

                        <Tooltip title="Disable">
                            <IconButton
                                onClick={() => disableOneAnnouncementById(params.row.id, pagination.pageParams,onSuccess, onError)(dispatch)}
                            >
                                <BlockIcon />
                            </IconButton>
                        </Tooltip>



                        <Tooltip title="Edit">
                            <IconButton
                                onClick={() => handleClickAction(params)}
                            >
                                <ModeEditOutlineIcon />
                            </IconButton>
                        </Tooltip>

                    </div>
                )
            }
        }
    ]

    const handleClickAction = (params: any) => {
        setIsEdit(true)
        handleClickEdit(params.row.id)
    }

    // pagination
    const announcementTotalData = useSelector((state: any) => state?.announcementReducer?.totalData)
    const pagination = usePagination(fetchAllAnnouncementOnSuccess)
    useEffect(() => {
        pagination.setTotalData(announcementTotalData)
    }, [announcementTotalData, pagination])
    const handleSearchChange = (searchVal: any) => {
        const searchStr = searchVal?.trim()?.toLowerCase()
        pagination.setSearchKey(searchStr)
    }

    const searchHandler = debounce(
        (searchVal:any) => {
            handleSearchChange(searchVal)
        }, 500
    )

    const renderSearchContainer = (handleChange: any) => <Grid item xs={12}>
        <div>
            <SearchBar
                variant="standard"
                placeholder='Search Announcement...'
                size='small'
                type='search'
                handleChange={handleChange}
            // isLoading={!isLoaded}
            />
        </div>
    </Grid>

    const [isEdit, setIsEdit] = useState(true)

    const openCreateAnnouncementModal = () => {
        setOpenAnnouncementModal(true)
        setIsLoaded(true)
        setIsEdit(false)
    }

    const renderView = (handleChange: any) => <div style={{ display: 'flex', flexDirection: 'row', justifyContent: "space-between", width: '90vw', marginBottom: '10px' }}>

        <div>
            {renderSearchContainer(handleChange)}
        </div>



        <div  
        className={clsx(isOpenDrawer && `tw-mr-36`)} 
         >
            <Button sx={{ backgroundColor: "#1976d2!important",  wordWrap: 'normal' }}
            // className={clsx(isOpenDrawer, `tw-mr-60`)}
            // className={"tw-mr-60"}
            // style={{marginRight: "240px"}}
                onClick={openCreateAnnouncementModal}
                variant="contained">
                {`Add ${router?.pathname?.slice(router?.pathname?.lastIndexOf('/') + 1)} record`}
            </Button>
        </div>
    </div>


    return (
        <>
            <MiniDrawer>
                {renderView(searchHandler)}
                <DataGridPremiumDemo rows={announcementRows} columns={announcementColumns}/>

                <Modal
                    aria-labelledby="transition-modal-title"
                    aria-describedby="transition-modal-description"
                    open={openAnnouncementModal}
                    onClose={() => closeModal()}
                    closeAfterTransition

                >
                    <Fade in={openAnnouncementModal}>
                        <Box 
                        component="div"
                        sx={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: '70vw',
                            height: '80vh',
                            minWidth: '390px',
                            p: 4,
                        }}>
                            <DraggableDialog
                                open={Boolean(openAnnouncementModal)}
                                onClose={() => closeModal()}
                                title={!isEdit ? `Create Announcement` : `Edit Announcement`}
                                isLoaded={Boolean(openAnnouncementModal)}
                                isFS={isFS}
                                fSHash={fSHash}
                            >

                                {
                                    isLoaded
                                        ?
                                        <EditAnnouncement currentAnnouncement={currentAnnouncement} isEdit={isEdit} paginationParams={pagination.pageParams}/>
                                        // <div>kkk</div>
                                        : <LoadingScreen message='Loading...' />
                                }
                            </DraggableDialog>
                        </Box>
                    </Fade>
                </Modal>
            </MiniDrawer>
        </>
    )
}

export default Announcement