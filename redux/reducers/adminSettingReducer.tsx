import { AdminSettingActionTypes } from "../actions/adminSettingActions"

const defaultState = {
    isDrawerOpen: true

}

const adminSettingReducer = (state = defaultState, action: any) => {
    switch (action.type) {
   
        case (AdminSettingActionTypes.ISOPENDRAWER):
          
            return { ...state, isDrawerOpen: action.payload}
        default:
            return state
    }
}

export default adminSettingReducer



