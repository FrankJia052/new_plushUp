import { PrizeActionTypes } from "../actions/prizeActions"

const defaultState = {
    allPrizes: [],
    currentPrize: [],
    currentPage: 1,
    totalPage: 1,
    totalData: 0,
}



const prizeReducer = (state = defaultState, action: any) => {
    switch (action.type) {

        case (PrizeActionTypes.ALLPRIZES):
            return { 
                ...state, 
                currentPage: action.payload.currentPage || defaultState.currentPage,
                totalPage: action.payload.totalPage || defaultState.totalPage,
                totalData: action.payload.totalData || defaultState.totalData,
                allPrizes: action.payload.prizes || defaultState.allPrizes,
            }

        case (PrizeActionTypes.CURRENTPRIZE):
            return { ...state, currentPrize:action.payload}

        default:
            return state
    }
}



export default prizeReducer
