export const CmsPaginationTypes = {
    SET_CURRENT_PAGE: "setCurrentPage",
    SET_PAGE_SIZE: "setPageSize",
    SET_DATA_SIZE: "setDataSize",    
    SET_SEARCH_KEY: "setSearchKey",
    INITIAL_DATA: "initialData",
    PAGINATION_LOADING: "paginationLoading",
    PAGINATION_LOADING_DONE: "paginationLoadingDone",
}

export const setCurrentPage = (currentPage: number) => (dispatch: any) => {
    dispatch({
        type: CmsPaginationTypes.SET_CURRENT_PAGE,
        payload: currentPage
    })
}

export const setPageSize = (pageSize: number) => (dispatch: any) => {
    dispatch({
        type: CmsPaginationTypes.SET_PAGE_SIZE,
        payload: pageSize
    })
}

export const setDataSize = (dataSize: number) => (dispatch: any) => {
    dispatch({
        type: CmsPaginationTypes.SET_DATA_SIZE,
        payload: dataSize
    })
}

export const setSearchKey = (searchKey: string) => (dispatch: any) => {
    dispatch({
        type: CmsPaginationTypes.SET_SEARCH_KEY,
        payload: searchKey
    })
}

export const initialPagination = () => (dispatch: any) => {
    dispatch({
        type: CmsPaginationTypes.INITIAL_DATA
    })
}

export const paginationLoading = () => (dispatch:any) => {
    dispatch({
        type: CmsPaginationTypes.PAGINATION_LOADING
    })
}

export const paginationLoadingDone = () => (dispatch:any) => {
    dispatch({
        type: CmsPaginationTypes.PAGINATION_LOADING_DONE
    })
}
