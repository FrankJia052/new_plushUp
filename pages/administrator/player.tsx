
import { NextPage } from 'next';
import { useEffect, useState } from 'react';
import MiniDrawer from "../../src/layout/Layout";
// import { fetchAllPlayers, fetchAllPlayersOnSuccess, sendSuccessMessage } from "../../redux/actions";
import { useDispatch, useSelector } from "react-redux";
import DataGridPremiumDemo from 'components/DatagridPremium';
import { makeStyles } from '@mui/styles';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import BlockIcon from '@mui/icons-material/Block';
import { IconButton, Tooltip, Modal, Fade, Box, Grid, debounce } from '@mui/material';

import DraggableDialog from 'components/DraggableDialog';
import LoadingScreen from 'components/LoadingScreen';
import SearchBar from 'components/SearchBar';
import { disableOnePlayerById, enableOnePlayerById, fetchAllPlayersOnSuccess } from '../../redux/actions/playerActions';
import { CmsPaginationTypes } from '../../redux/actions/cmsPaginationAction';
import usePagination from 'hooks/usePagination';
import { sendErrorMessage, sendSuccessMessage } from '../../redux/actions/messageActions';
// import { debounce } from '@mui/material/utils'


const useStyles = makeStyles({
    active: {
        backgroundColor: '#81B622'
    },
    inactive: {
        backgroundColor: '#B9B7BD'
    },
})


const Player: NextPage = () => {
    const [openPlayerModal, setOpenPlayerModal] = useState(false)
    const classes = useStyles()

    const dispatch = useDispatch()

    // pagination
    const playerTotalData = useSelector((state: any) => state?.playerReducer?.totalData)
    const pagination = usePagination(fetchAllPlayersOnSuccess)

    useEffect(() => {
        pagination.setTotalData(playerTotalData)
    }, [playerTotalData, pagination])

    const allPlayers = useSelector((state: any) => state?.playerReducer?.allPlayers)

    // console.log(`allPlayers--->`, allPlayers)

    const isFS = useSelector((state: any) => state.counter?.draggableDialogFS)
    const fSHash = useSelector((state: any) => state.counter?.draggableDialogFSHash)

    const [playerRows, setPlayerRows] = useState([])

    useEffect(() => {
        const newDisplayTable: any = []
        allPlayers?.forEach((player: any) => {
            const newPlayer = {
                id: player._id,
                name: player.userName,
                email: player.email,
                gamePlayed: player.gamePlayed,
                moneySpent: player.moneySpent.$numberDecimal,
                winRate: player.winRate.$numberDecimal,
                token: player.token,
                isActive: player.isActive,
                wins: player.wins
            }
            newDisplayTable.push(newPlayer)
        })

        setPlayerRows(newDisplayTable)

    }, [allPlayers])


    const playerColumns = [
        { field: 'email', headerName: 'Email', width: 200, editable: false },
        { field: 'name', headerName: 'Name', width: 200, editable: false },
        { field: 'winRate', headerName: 'Win Rate', width: 200, editable: false },
        { field: 'token', headerName: 'Token', width: 200, editable: false },
        { field: 'moneySpent', headerName: 'Money Spent', width: 200, editable: false },
        {
            field: 'isActive', headerName: 'Status', width: 200, editable: false,
            cellClassName: (params: any) => params.row.isActive ? classes.active : classes.inactive
        },
        {
            field: "actions",
            headerName: "Actions",
            sortable: false,
            width: 200,
            disableClickEventBubbling: false,
            renderCell: (params: any) => {
                return (
                    <div className="d-flex justify-content-between align-items-center" style={{ cursor: "pointer" }}>

                        <Tooltip title="Enable">
                            <IconButton onClick={() => enableOnePlayerById(params.row.id, pagination.pageParams, onSuccess, onError)(dispatch)}>
                                <CheckCircleOutlineIcon />
                            </IconButton>
                        </Tooltip>

                        <Tooltip title="Disable">
                            <IconButton
                                onClick={() => disableOnePlayerById(params.row.id, pagination.pageParams, onSuccess, onError)(dispatch)}
                            >
                                <BlockIcon />
                            </IconButton>
                        </Tooltip>

{/* admin cannot edit player's profile */}
                        {/* <Tooltip title="Edit">
                            <IconButton
                                onClick={() => setOpenPlayerModal(true)}
                            >
                                <ModeEditOutlineIcon />
                            </IconButton>
                        </Tooltip> */}

                    </div>
                );
            }
        }

    ]

    const handleSearchChange = (searchVal: any) => {
        const searchStr = searchVal?.trim()?.toLowerCase()
        pagination.setSearchKey(searchStr)
        // localStorage.setItem("searchKey", searchStr)
    }

    const searchHandler = debounce(
        (searchVal: any) => {
            handleSearchChange(searchVal)
        }, 500
    )

    const renderSearchContainer = (handleChange: any) => <Grid item xs={12}>
        <div>
            <SearchBar
                variant="standard"
                placeholder='Search player...'
                size='small'
                type='search'
                handleChange={handleChange}
            // isLoading={!isLoaded}
            />
        </div>
    </Grid>

    const renderView = (handleChange: any) => <Grid container direction='row'>
        {renderSearchContainer(handleChange)}
    </Grid>

const onSuccess = (msg: any) => {
    sendSuccessMessage(dispatch, msg)
}
const onError = (msg: any) => {
    sendErrorMessage(dispatch, msg)
}

    return (
        <>
            <MiniDrawer>
                {renderView(searchHandler)}
                {/* <SearchBar listName='allPlayers' filterTarget='email' resetMethod={() => fetchAllPlayers()(dispatch)} /> */}
                <div>
                    <DataGridPremiumDemo rows={playerRows} columns={playerColumns}/>
                    {/* modal */}

                    <Modal
                        aria-labelledby="transition-modal-title"
                        aria-describedby="transition-modal-description"
                        open={openPlayerModal}
                        onClose={() => setOpenPlayerModal(false)}
                        closeAfterTransition
                    >
                        <Fade in={openPlayerModal}>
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
                                    open={Boolean(openPlayerModal)}
                                    onClose={() => setOpenPlayerModal(false)}
                                    title={`Edit player`}
                                    isLoaded={Boolean(openPlayerModal)}
                                    isFS={isFS}
                                    fSHash={fSHash}
                                >

                                    {
                                        openPlayerModal
                                            ?
                                            <div>kkk</div>
                                            // renderTabView()
                                            : <LoadingScreen message='Loading...' />
                                    }
                                </DraggableDialog>
                            </Box>
                        </Fade>
                    </Modal>

                </div>
            </MiniDrawer>

        </>

    )
}

export default Player