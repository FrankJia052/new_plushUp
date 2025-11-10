import { combineReducers } from "redux";
import playerReducer from "./playerReducer";
import messageReducer from "./messageReducer";
import prizeReducer from "./prizeReducer";
import userSettingReducer from "./userSettingReducer";
import announcementReducer from "./announcementReducer";
import categoryReducer from "./categoryReducer";
import cmsPaginationReducer from "./cmsPaginationReducer";
import adminSettingReducer from "./adminSettingReducer";
import extraRewardReducer from "./extraRewardReducer";
import dailyRewardReducer from "./dailyRewardReducer";





const reducer = combineReducers({
    playerReducer,
    messageReducer,
    prizeReducer,
    userSettingReducer,
    announcementReducer,
    categoryReducer,
    cmsPaginationReducer,
    adminSettingReducer,
    extraRewardReducer,
    dailyRewardReducer
})

export default reducer

