import React, { useEffect, useState } from 'react';
import { makeStyles } from '@mui/styles';
import { FormControl, Grid, MenuItem, Select, Typography, Pagination, TablePagination } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllPrizeOnSuccess } from '../../redux/actions/prizeActions';
import { sendErrorMessage, sendSuccessMessage } from '../../redux/actions/messageActions';
import { CmsPaginationTypes } from '../../redux/actions/cmsPaginationAction';

const useStyles = makeStyles((theme: any) => ({
    root: {
        padding: "8px 16px"
    },
    selection: {
        marginLeft: "8px",
        marginRight: "16px",
        fontSize: '0.875rem'
    }
}))

const CustomFooterOverlay = (
    // page, handlePageChange, pageSize, setPageSize, 
    // apiRef
    // , pageCount
    // searchKey: any
) => {
    const classes = useStyles()
    const dispatch = useDispatch()
    const currentPage = useSelector((state:any) => state?.cmsPaginationReducer?.currentPage)
    const pageSize = useSelector((state:any) => state?.cmsPaginationReducer?.pageSize)
    const totalData = useSelector((state:any) => state?.cmsPaginationReducer?.totalData)

    const handleChangePage = (event:any, newPage:any) => {
        dispatch({type: CmsPaginationTypes.SET_CURRENT_PAGE, payload: newPage + 1})
    }

    return (
        <Grid container
            spacing={2}
            justifyContent='space-between'
            alignItems='center'
            className={classes.root}>

            <Grid item>
                <Grid container alignItems='center'>
                    <Grid item>
                        <TablePagination
                            component="div"
                            count={totalData || 0}
                            page={currentPage - 1}
                            onPageChange={
                                (e: React.MouseEvent<HTMLButtonElement> | null, newPage: number) => {
                                    handleChangePage(e, newPage)
                            }
                        }
                            rowsPerPage={pageSize}
                            rowsPerPageOptions={[10, 25, 50]}
                            // rowsPerPageOptions={[2, 5, 10]}
                            onRowsPerPageChange={(e: any) => {
                                dispatch({type: CmsPaginationTypes.SET_PAGE_SIZE, payload: parseInt(e.target.value, 10)})
                            }
                            }
                        />
                    </Grid>
                </Grid>
            </Grid>
        </Grid>
    )
}

export default CustomFooterOverlay
