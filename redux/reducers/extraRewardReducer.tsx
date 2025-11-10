import { ExtraRewardActionTypes } from "../actions/extraRewardActions"


const defaultState = {
    allExtraReward: [],
  
}

const extraRewardReducer = (state = defaultState, action: any) => {
    switch (action.type) {

        case (ExtraRewardActionTypes.ALLEXTRAREWARD):
        return { ...state, allExtraReward: action.payload }

   
        default:
            return state
    }
}



export default extraRewardReducer
