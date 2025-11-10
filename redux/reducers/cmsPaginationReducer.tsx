import { CmsPaginationTypes } from "../actions/cmsPaginationAction"

const defaultState = {
    currentPage: 1,
    pageSize: 10,
    totalData: 0,
    searchKey: "",
    isLoading: false,
}

const CmsPaginationReducer = (state=defaultState, action:any) => {
    switch(action.type) {
        case(CmsPaginationTypes.SET_CURRENT_PAGE): 
            return {
                ...state,
                currentPage: action.payload,
                isLoading: false,
            }
        case(CmsPaginationTypes.SET_PAGE_SIZE):
            return {
                ...state,
                pageSize: action.payload
            }
        case(CmsPaginationTypes.SET_DATA_SIZE):
            return {
                ...state,
                totalData: action.payload
            }
        case(CmsPaginationTypes.SET_SEARCH_KEY):
            return {
                ...state,
                searchKey: action.payload
            }
        case(CmsPaginationTypes.PAGINATION_LOADING):
            return {
                ...state,
                isLoading: true
            }
        case(CmsPaginationTypes.PAGINATION_LOADING_DONE):
            return {
                ...state,
                isLoading: false
            }

        case(CmsPaginationTypes.INITIAL_DATA):
            return defaultState
        default:
            return state
    }
}

export default CmsPaginationReducer