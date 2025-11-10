import * as React from 'react';
import Box from '@mui/material/Box';
import {
    DataGridPremium,
    GridToolbar,
    useGridApiRef,
    useKeepGroupedColumnsHidden,
} from '@mui/x-data-grid-premium';
// import { GridToolbar } from '@mui/x-data-grid-pro';
import { useDemoData } from '@mui/x-data-grid-generator';
import {makeStyles} from '@mui/styles';
import CustomFooterOverlay from './CustomFooterOverlay';
import { useState } from 'react';


interface Props {
    rows: any
    columns: any
}

const useStyles = makeStyles({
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


const DataGridPremiumDemo:React.FC<Props> = ({rows, columns}) => {

    const classes = useStyles()
    const { data, loading } = useDemoData({
        dataSet: 'Commodity',
        rowLength: 100,
        editable: true,
        visibleFields: [
            'commodity',
            'quantity',
            'filledQuantity',
            'status',
            'isFilled',
            'unitPrice',
            'unitPriceCurrency',
            'subTotal',
            'feeRate',
            'feeAmount',
            'incoTerm',
        ],
    });


const allData = {columns: columns, rows: rows}



    const apiRef = useGridApiRef();

    
    // const page = 10
 
    // const pageCount = 2
    // const [pageSize, setPageSize] = useState(0)
    // const handlePageChange = (e: any) => {
    //     setPageSize(e)


    // }



    const pageGridComponents = {
        Toolbar: GridToolbar,
        Footer: () => CustomFooterOverlay(),
        // LoadingOverlay: CustomLoadingOverlay
    }




    return (
        <Box
        component= "div"
        sx={{ height: '80vh', width: '100%' }}>
            <DataGridPremium
                className={classes.gridList}
                {...allData}
                // pagination={true}
                apiRef={apiRef}
                loading={loading}
                disableRowSelectionOnClick
                // initialState={{
                //     pagination: { paginationModel: { pageSize: 10 } },}}
                // pageSizeOptions={[10, 25, 50]}
                slots={{ toolbar: GridToolbar,
                    footer: CustomFooterOverlay
                }}
                // components={pageGridComponents}
            />
        </Box>
    );
}

export default DataGridPremiumDemo
