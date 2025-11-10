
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

import SearchBar from 'components/SearchBar';

import { useRouter } from 'next/router';

import { sendErrorMessage, sendSuccessMessage } from '../../redux/actions/messageActions';
import { disableOneAnnouncementById, enableOneAnnouncementById, fetchAllAnnouncementOnSuccess, fetchOneAnnouncementById } from '../../redux/actions/announcementActions';
import { copyToClipboard } from 'utils/script';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { makeStyles } from '@mui/styles';
import EditAnnouncement from 'components/EditAnnouncement';
import usePagination from 'hooks/usePagination';
import clsx from 'clsx';
import { DataGridPremium } from '@mui/x-data-grid-premium';







const useStyles = makeStyles({
    active: {
        backgroundColor: '#81B622'
    },
    inactive: {
        backgroundColor: '#B9B7BD'
    },
    none: {
        backgroundColor: 'white',
        zIndex: "-999"
    },
    gridList: {
        '& .multiline': {
            lineHeight: 'normal'
        },
        '& div[style*="z-index: 100000"]': {
            display: 'none'
        },

        '& .css-wop1k0-MuiDataGrid-footerContainer': {
            justifyContent: 'flex-start'
        },

        '& p': {
            marginTop: '14px'
        }
}
})

import {
    // DataGridPremium,
    GridToolbar,
    useGridApiRef,
    useKeepGroupedColumnsHidden,
  } from '@mui/x-data-grid-premium';

import { fetchAllExtraReward } from '../../redux/actions/extraRewardActions';
import moment from 'moment';
import EditExtraReward from 'components/EditExtraReward';



const ExtraReward: NextPage = () => {

    const classes = useStyles()
    const router = useRouter()

    const dispatch = useDispatch();



    useEffect(() => {
        fetchAllExtraReward()(dispatch)
    }, [])

    const allExtraReward = useSelector((state: any) => state.extraRewardReducer.allExtraReward)

// const [extraRewardRows, setExtraRewardRows] = useState([])
//     useEffect(() => {
//       const newDisplayTable: any = [];
//       allExtraReward?.forEach((announcement: any) => {

//           const newAnnouncement = {
//               id: announcement._id,
//               year: announcement.year,
//               month: announcement.month,
//               daysForRewards: announcement.daysForRewards,
//               isActive: announcement.isActive,
//           }
//           newDisplayTable.push(newAnnouncement);
//       })
//       setExtraRewardRows(newDisplayTable);
//   }, [allExtraReward])



const currentExtraReward = [] as any

  
const columns = [
  {field: "id", headerName: "Id", width: 100},
  {field: "year", headerName: "Year", width: 100},
  {field: "month", headerName: "Month", width: 100,
  renderCell: (params: any) => { 
    return (
        <div className="d-flex justify-content-between align-items-center" >  
                {moment().month(params.value-1).format("MMM")}
        </div>
    )
}
},
  {field: "token", headerName: "Token number", width: 100},
  {field: "daysForRewards", headerName: "Get Extra Reward Requirement", width: 300},
  {field: "isActive", headerName: "Status", width: 100, 
  cellClassName: (params: any) =>  params.row.isActive === undefined ? classes.none : params.row.isActive ? classes.active : classes.inactive},
]

      const apiRef = useGridApiRef();
    
      const initialState = useKeepGroupedColumnsHidden({
        apiRef,
        initialState: {
        //   ...data.initialState,
          rowGrouping: {
            // ...data.initialState?.rowGrouping,
            model: ['year', 'month'],
          },
          sorting: {
            sortModel: [{ field: '__row_group_by_columns_group__', sort: 'asc' }],
          },
        //   aggregation: {
        //     model: {
        //       quantity: 'sum',
        //     },
        //   },
        },
      });



      const data = {columns: columns, rows: allExtraReward}

      const [isLoaded, setIsLoaded] = useState(false)
      const [openExtraRewardModal, setOpenExtraRewardModal] = useState(false)
      const [isEdit, setIsEdit] = useState(true)

      const openCreateExtraRewardModal = () => {
        setOpenExtraRewardModal(true)
        setIsLoaded(true)
        setIsEdit(false)
    }

    const closeModal = () => {
        dispatch({ type: 'currentExtraReward', payload: [] })
        setOpenExtraRewardModal(false)
        setIsLoaded(false)
    }

    const isFS = useSelector((state: any) => state.userSetting?.draggableDialogFS)
    const fSHash = useSelector((state: any) => state.userSetting?.draggableDialogFSHash)
    return (
        <>
            <MiniDrawer>

            <div>
            <Button sx={{ backgroundColor: "#1976d2!important",  wordWrap: 'normal', marginBottom: "20px" }}
            // className={clsx(isOpenDrawer, `tw-mr-60`)}
            // className={"tw-mr-60"}
            // style={{marginRight: "240px"}}

                onClick={openCreateExtraRewardModal}
                variant="contained">
                {`Add ${router?.pathname?.slice(router?.pathname?.lastIndexOf('/') + 1)} record`}
            </Button>
        </div>
           
                <Box component="div" sx={{ height: '90vh', width: '100%' }}>
                    <DataGridPremium
                      className={classes.gridList}
                        {...data}
                        apiRef={apiRef}
                        // loading={loading}
                        disableRowSelectionOnClick
                        initialState={initialState}
                        slots={{ toolbar: GridToolbar }}
                    />
                </Box>



                <Modal
                    aria-labelledby="transition-modal-title"
                    aria-describedby="transition-modal-description"
                    open={openExtraRewardModal}
                    onClose={() => closeModal()}
                    closeAfterTransition

                >
                    <Fade in={openExtraRewardModal}>
                        <Box component="div" sx={{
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
                                open={Boolean(openExtraRewardModal)}
                                onClose={() => closeModal()}
                                title={!isEdit ? `Create Extra Reward` : `Edit Extra Reward`}
                                isLoaded={Boolean(openExtraRewardModal)}
                                isFS={isFS}
                                fSHash={fSHash}
                            >

                                {
                                    isLoaded
                                        ?
                                       
                                        <EditExtraReward currentExtraReward={currentExtraReward} isEdit={isEdit}/>
                                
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

export default ExtraReward