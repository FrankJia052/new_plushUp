import { PlayerActionTypes } from "../actions/playerActions"

const defaultState = {
    currentPage: 1,
    totalPage: 1,
    totalData: 0,
    allPlayers: [],
}

const playerReducer = (state = defaultState, action: any) => {
    switch (action.type) {
        case (PlayerActionTypes.ALLPLAYERS):   
            return { 
                ...state, 
                currentPage: action?.payload?.currentPage || defaultState.currentPage,
                totalPage: action?.payload?.totalPage || defaultState.totalPage,
                totalData: action?.payload?.totalData || defaultState.currentPage,
                allPlayers: action?.payload?.users || defaultState.allPlayers 
            }

        default:
            return state
    }
}



export default playerReducer
