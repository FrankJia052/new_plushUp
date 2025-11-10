
import { NextPage } from 'next';
import { useEffect, useState } from 'react';
import MiniDrawer from "../../src/layout/Layout";
import { useDispatch, useSelector } from 'react-redux';
import { Box, Fade, IconButton, Tooltip, Modal, Grid, FormControl, FormLabel, TextField, InputLabel, debounce, Button } from '@mui/material';
import ModeEditOutlineIcon from '@mui/icons-material/ModeEditOutline';
import DataGridPremiumDemo from 'components/DatagridPremium';
import DraggableDialog from 'components/DraggableDialog';
import LoadingScreen from 'components/LoadingScreen';
import EditPrize from 'components/EditPrize';
import SearchBar from 'components/SearchBar';
import Image from 'next/image'
import { useRouter } from 'next/router';
import { fetchAllPrizeOnSuccess, fetchOnePrizeById } from '../../redux/actions/prizeActions';
import { fetchAllCategoryNameByTypePrize } from '../../redux/actions/categoryActions';
import usePagination from 'hooks/usePagination';


const Prize:NextPage = () => {

    const dispatch=useDispatch();

    const router = useRouter()

    const [isLoaded, setIsLoaded] = useState(false)

    const [openPlayerModal, setOpenPlayerModal] = useState(false)

    const handleClickEdit = (id: any) => {

   
        setOpenPlayerModal(true)
        fetchOnePrizeById(id, (isSuccess: any) => {
            if(isSuccess){
                setIsLoaded(true)
            }
        })(dispatch)
    }

    const currentPrize = useSelector((state: any) => state?.prizeReducer?.currentPrize)




   const closeModal = () => {
    dispatch({ type: 'currentPrize',payload: []})
    setOpenPlayerModal(false)

    setIsLoaded(false)
}

    useEffect(() => {
        fetchAllCategoryNameByTypePrize()(dispatch)
    },[dispatch])

    const allPrizeCategoryName = useSelector((state: any) => state?.categoryReducer.allPrizeCategoryName )

    const allPrizes = useSelector((state: any) => state?.prizeReducer?.allPrizes)

    const isFS = useSelector((state: any) => state.userSetting?.draggableDialogFS)
    const fSHash = useSelector((state: any) => state.userSetting?.draggableDialogFSHash)
    

    const [prizeRows,setPrizeRows]=useState([]);

    useEffect(()=>{
        const newDisplayTable:any=[];
        allPrizes?.forEach((prize:any)=>{
        
            const newPrize={
                id:prize._id,
                name:prize.prizeName,
                inventories:prize.inventories._id,
                image: prize.image,
                category: prize?.category?.name,
                value: prize.value,
                description: prize.description
            }
            newDisplayTable.push(newPrize);
        })
        setPrizeRows(newDisplayTable);
    },[allPrizes])

  

    const prizeColumns=[
        {field:'name',headerName:'Prize Name', width:200,editable:false},
        {field:'category',headerName:'Prize Category', width:100, editable:false},
        {field:'value',headerName:'Prize Value', width:100, editable:false},
        {field:'description',headerName:'Prize Description', width:100, editable:false},
        {field:'image',headerName:'Prize Image', width:100, editable:false,
        renderCell:(params:any)=>{
            return (
               <div className="d-flex justify-content-between align-items-center" style={{ cursor: "pointer" }}>
                    <div className="d-flex justify-content-between align-items-center" >
                    <Tooltip title={
                         <Image
                            src={params.row.image}
                            width={800}
                            height={1200}
                            alt="Picture of the prize"
                        />
                    }>
                           <Image
                           
                            src={params.row.image}
                            width={500}
                            height={800}
                            alt="Picture of the prize"
                        />
                    </Tooltip>
                    </div>
                

            </div>
            )
        }
    },
        {field:'id',headerName:'Id',width:300,editable:false},
        // {field:'inventories',headerName:'Inventories', width:200,editable:false},
        {
            field:"actions",
            headerName:"Actions",
            sortable:false,
            width:200,
            disableClickEventBubbling:false,
            renderCell:(params:any)=>{
                return (
                    <div className="d-flex justify-content-between align-items-center" >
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
const prizeTotalData = useSelector((state:any) => state?.prizeReducer?.totalData)

const pagination = usePagination(fetchAllPrizeOnSuccess)

useEffect(() => {
    pagination.setTotalData(prizeTotalData)
}, [prizeTotalData, pagination])

const handleSearchChange = (searchVal: any) => {
    const searchStr = searchVal?.trim()?.toLowerCase()
    pagination.setSearchKey(searchStr)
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
            placeholder='Search prize...'
            size='small'
            type='search'
            handleChange={handleChange}
            // isLoading={!isLoaded}
            />
    </div>
</Grid>

const [isEdit, setIsEdit] = useState(true)

const openCreatePlayerModal = () => {
    setOpenPlayerModal(true)
    setIsLoaded(true)
    setIsEdit(false)
}

    const renderView = (handleChange: any) => <div style={{display: 'flex', flexDirection: 'row', justifyContent: "space-between", width: '90vw',marginBottom: '10px'}}>

      
            <div>
                 {renderSearchContainer(handleChange)}
            </div>
             
 

   <div >
      <Button sx={{backgroundColor: "#1976d2!important", marginRight: "20px!important", wordWrap: 'normal'}} 
        onClick={openCreatePlayerModal}
        variant="contained">
            {`Add ${router?.pathname?.slice(router?.pathname?.lastIndexOf('/') + 1)} record`}
        </Button>
   </div>
      
      
  
    </div>


    return (
        <>
            <MiniDrawer>
           
                 { renderView(searchHandler) }
      
           
                {/* <SearchBar listName='allPrizes' filterTarget='prizeName' resetMethod={() => fetchAllPrize(onSuccess)(dispatch)}/> */}
                <DataGridPremiumDemo rows={prizeRows}  columns={prizeColumns}/>
                
                {/* Modal */}

                <Modal
                        aria-labelledby="transition-modal-title"
                        aria-describedby="transition-modal-description"
                        open={openPlayerModal}
                        onClose={() => closeModal()}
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
                                    onClose={() => closeModal()}
                                    title={!isEdit ? `Create Prize` : `Edit Prize`}
                                    isLoaded={Boolean(openPlayerModal)}
                                    isFS={isFS}
                                    fSHash={fSHash}
                                >
                               
                                    {
                                     (isLoaded && currentPrize)
                                            ? 
                                            <EditPrize currentPrize={currentPrize} isEdit={isEdit} allPrizeCategoryName={allPrizeCategoryName} paginationParams={pagination.pageParams}/>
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

export default Prize