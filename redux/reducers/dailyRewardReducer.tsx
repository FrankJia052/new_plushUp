import { DailyRewardActionTypes } from "../actions/dailyRewardAction"



const defaultState = {
    allDailyReward: [],
  
}

const dailyRewardReducer = (state = defaultState, action: any) => {
    switch (action.type) {
       

        case (DailyRewardActionTypes.ALLDAILYREWARD):
            // const allDailyReward = action.payload?.data?.map((item: any) => item?.token)
            
        return { ...state, allDailyReward: action.payload }

   
        default:
            return state
    }
}



export default dailyRewardReducer
