import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    Button,
    Grid, IconButton,
    Paper,
    Table, TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow, Tooltip, Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import { Cancel, Delete, Edit } from '@mui/icons-material';
// import AddCategoryInput from './CategoryInput';

// import ResponsiveDialog from '../../dialog/ResponsiveDialog';
import { sendErrorMessage, sendSuccessMessage } from '../../redux/actions/messageActions';
import AddCategoryInput from './CategoryInput';
import ResponsiveDialog from './ResponsiveDialog';

const useStyles = makeStyles((theme: any) => ({
    headingRoot: {
        minHeight: '100%',
        marginTop: `calc(0px - 32px)`,
        paddingBottom: '24px'
    },
    pageTitle: {
        marginTop: '1rem',
        marginBottom: '1rem',
        [theme?.breakpoints?.down('xs')]: {
            marginBottom: '.1rem'
        }
    },
    catName: {
        display: 'inline-block',
        marginRight: '8px'
    },
    marginTop: {
        marginTop: '24px',
    },
    marginBottom: {
        marginBottom: '40px',
    },
    marginLeft: {
        marginLeft: '2rem',
    },
    paper: {
        marginTop: '24px',
        padding: '24px',
    },
    closeButton: {
        marginBottom: `calc(0px - 48px)`,
    },
}))

type CategoryManagerProps = {
    allCategories1: any;
    fetchCategoryAction: Function;
    addCategoryAction: Function;
    deleteCategoryAction: Function;
    updateCategoryAction: Function;
    titleName: string
};

interface CatProps {
    tempCatMap: any
}







const CategoryManager = ({ allCategories1,
    fetchCategoryAction,
    addCategoryAction,
    deleteCategoryAction,
    updateCategoryAction,
    titleName
}: CategoryManagerProps) => {

 


    const allCategories = allCategories1.map((element: any, index: any) => ({...element, id: index }))



    const classes = useStyles()
    const dispatch = useDispatch()

    const [isLoaded, setIsLoaded] = useState(false)
    const [isCatLoaded, setIsCatLoaded] = useState(false)

    const [categoriesMap, setCategoriesMap] = useState({})
    const [isShowEditInput, setIsShowEditInput] = useState(false)

    const [hash, setHash] = useState('init')
    const [openDeleteDialogue, setOpenDeleteDialogue] = useState(false)
    const [selectedCategoryForDel, setSelectedCategoryForDel] = useState(-1)

    const loadData = () => {
        (async () => {
            setIsCatLoaded(await fetchCategoryAction()(dispatch))
        })()
    }
    useEffect(loadData, [])

    useEffect(() => {
        if (allCategories && isCatLoaded) {
            // Map each category to an open or closed state to indicate whether the field is being edited
            const tempCatMap = {} as any
            allCategories.forEach((cat: any) => { tempCatMap[cat.id] = false })
            setCategoriesMap(tempCatMap)
            setIsLoaded(true)
        }
    }, [isCatLoaded])


    const handleDeleteOpen = (id: any) => {
        setSelectedCategoryForDel(id)
        setOpenDeleteDialogue(true)
        setHash(Math.random().toString(16).substring(2, 10));
    }

    

    const onOperationSuccess = (msg: any) => sendSuccessMessage(dispatch, msg)
    const onOperationError = (msg: any) => sendErrorMessage(dispatch, msg)
    const onDeleteCat = () => {
        deleteCategoryAction(allCategories[selectedCategoryForDel]._id,
            (msg: any) => onOperationSuccess(msg),
            (msg: any) => onOperationError(msg))
            (dispatch)
    }

    const onEditCB = (id: any, name: any) => {
       
        const cleanName = name.trim()
        // Toggle edit field off
        setCategoriesMap({ ...categoriesMap, [id]: false })
        // see if name changed
        const hasChanged = cleanName !== '' && allCategories.find((cat: any) => cat.id === id).name !== cleanName
        if (hasChanged) {
            updateCategoryAction({id:allCategories[id]._id , name: name }, 
                (msg: any) => onOperationSuccess(msg),
                (msg: any) => onOperationError(msg))
                (dispatch)
        }
    }

    const onAddCB = (id: any, name: any) => {
        const cleanName = name.trim()
        // see if name entered
        const hasChanged = cleanName !== ''
        if (hasChanged) {
            addCategoryAction({name :cleanName, type: 'prize'},
                (msg: any) => onOperationSuccess(msg),
                (msg: any) => onOperationError(msg))
                (dispatch)
        }
    }

    const renderTopButtons = () => (
        <div>
            {!isShowEditInput &&
                <Button
                //  color='secondary'
                    variant='contained'
                    style={{backgroundColor: '#1976D2'}}
                    onClick={() => {
                        setIsShowEditInput(true)
                        // Attempt to scroll into view
                        const bottomElem = document.getElementById('emptyDivAtTheBottom')
                        if (bottomElem) bottomElem.scrollIntoView({ block: 'end', behavior: 'smooth' })
                    }}>
                    Add Category
                </Button>
            }
        </div>
    )


    const renderTable = () => (
        <TableContainer component={Paper}    style={{ marginTop: '32px'}}>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Category Name</TableCell>
                        <TableCell align="right">Delete</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {allCategories.map((cat: any) => {
                        console.log(`cat===>`, cat.id)
               
                        return (<TableRow key={cat.id}>
                        <TableCell scope="row">
                            {Object.values(categoriesMap)[cat.id]
                                ? <AddCategoryInput cb={onEditCB} id={cat.id} name={cat.name} 
                                 label='Category Name'
                                placeholder='Enter a category name'
                                disabled={false}/>
                                : <>
                                    <div className={classes.catName}>{cat.name}</div>
                                    <Tooltip title='Edit' placement='top'>
                                        <IconButton color='primary'
                                            size='small'
                                            component='span'
                                            onClick={() => setCategoriesMap({ ...categoriesMap, [cat.id]: true })}>
                                            <Edit fontSize='small' />
                                        </IconButton>
                                    </Tooltip>
                                </>
                            }
                        </TableCell>
                        <TableCell align="right">
                            <Tooltip title='Delete' placement='top'>
                                <IconButton color='primary'
                                    size='small'
                                    component='span'
                                    onClick={(e: any) => {
                                        handleDeleteOpen(cat.id)}}>
                                    <Delete />
                                </IconButton>
                            </Tooltip>
                        </TableCell>
                    </TableRow>)})}
                    
                    
                  
                </TableBody>
            </Table>
        </TableContainer>
    )

    return (
        <div>
            <Grid alignItems="center" container className={classes.headingRoot}>
                <Typography variant="h6" color="textPrimary" style={{marginTop: '32px'}} className={classes.pageTitle}>
                    {titleName}
                </Typography>
                <Grid item xs={12}>
                    {renderTopButtons()}
                </Grid>
            </Grid>



            {isShowEditInput &&
                <div style={{marginTop: "-30px"}}>
                    <Grid alignItems="center" container justifyContent="flex-end" className={classes.closeButton}>
                        <Grid item>
                            <IconButton onClick={() => setIsShowEditInput(!isShowEditInput)}>
                                {isShowEditInput && <Tooltip title='Close' placement='left'><Cancel style={{ color: 'red' }} /></Tooltip>}
                            </IconButton>
                        </Grid>
                    </Grid>
                    <Paper className={classes.paper} id='new-cat-input'>
                        <Typography variant='h4'>Add New Category:</Typography>
                        <div className={classes.marginLeft}>
                            <AddCategoryInput id='' name='' cb={onAddCB}  label='Category Name'
                                placeholder='Enter a category name'
                                disabled={false}/>
                        </div>
                    </Paper>
                </div>
            }




            {/* {isLoaded  && renderTable()} */}

             {renderTable()}

        

            <ResponsiveDialog
                isOpen={openDeleteDialogue} openHash={hash}
                title="Delete Category" content={`Delete category "${allCategories?.find((cat: any) => cat.id === selectedCategoryForDel)?.name || 'NULL'}"?`}
                Buttons={
                    [
                        { name: "Yes", event: () => onDeleteCat() },
                        { name: "Cancel", event: () => setSelectedCategoryForDel(-1) }
                    ]
                }
            />

            <div className={classes.marginBottom} id='emptyDivAtTheBottom' />
        </div>

    )
}

export default CategoryManager
