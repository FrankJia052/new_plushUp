import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { useDispatch } from "react-redux"
import { useSelector } from "react-redux"
import { CmsPaginationTypes } from "../../redux/actions/cmsPaginationAction"
import { sendErrorMessage, sendSuccessMessage } from "../../redux/actions/messageActions"

// this pagination must work with DataGridPremiumDemo component
const usePagination = (fetchData: any) => {
    const dispatch = useDispatch()
    // flag to render the data again
    const [hasInitialDataBeenSet, setHasInitialDataBeenSet] = useState(false)
    
    const pageSize = useSelector((state:any) => state?.cmsPaginationReducer?.pageSize)
    const currentPage = useSelector((state:any) => state?.cmsPaginationReducer?.currentPage)
    const searchKey = useSelector((state: any) => state?.cmsPaginationReducer?.searchKey)
    const pageParams = useMemo(() => {
        return {
            pageSize,
            currentPage,
            searchKey
        }
    }, [pageSize, currentPage, searchKey])

    const onSuccess = useCallback((msg: any) => {
        sendSuccessMessage(dispatch, msg)
    }, [dispatch])
    const onError = useCallback((msg: any) => {
        sendErrorMessage(dispatch, msg)
    }, [dispatch])

    // reset the currentPage to 1 when search key or page size change
    useEffect(() => {
        dispatch({type: CmsPaginationTypes.SET_CURRENT_PAGE, payload: 1})  
        setHasInitialDataBeenSet(true)      
    }, [dispatch, searchKey, pageSize])

    // reset pagination params when switch fetchData method
    useEffect(() => {
        if(fetchData) {
            dispatch({type: CmsPaginationTypes.INITIAL_DATA})
            setHasInitialDataBeenSet(true)
        }
    }, [dispatch, fetchData])

    // change pages
    useEffect(() => {
        if(!hasInitialDataBeenSet) {
            setHasInitialDataBeenSet(true)
        }
    }, [currentPage])

    // fetch the user data
    useEffect(() => {
        if(hasInitialDataBeenSet) {
            fetchData(pageParams, onSuccess, onError)(dispatch)
            setHasInitialDataBeenSet(false)
        }
    }, [dispatch, fetchData, onError, onSuccess, pageParams, hasInitialDataBeenSet])

    function setSearchKey(searchKey: string) {
        dispatch({type: CmsPaginationTypes.SET_SEARCH_KEY, payload: searchKey})
    }
    function setTotalData(totalData: number) {
        dispatch({type: CmsPaginationTypes.SET_DATA_SIZE, payload: totalData})
    }

    return {
        setSearchKey,
        setTotalData,
        pageParams,
    }
}

export default usePagination