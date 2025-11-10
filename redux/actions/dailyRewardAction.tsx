import { api } from "../api"

export const DailyRewardActionTypes = {
    ALLDAILYREWARD: 'allDailyReward'


}




// list all daily reward rule for specific year and month
export const fetchAllDailyRewardByYearAndMonth = (params: any) => async (dispatch: any) => {
    try {

        console.log(`params===>`, params)
        const res = await api.get(`/admin/dailyReward/list`, {params: params})

        if (res.data.status) {
           dispatch({type: DailyRewardActionTypes.ALLDAILYREWARD, payload: {data:res.data.data, ...params}})
        }
    } catch (err) {
        console.log(`fetch all daily reward failed`)

    }
}


// list all daily reward rule
export const fetchAllDailyReward = () => async (dispatch: any) => {
    try {


        const res = await api.get(`/admin/dailyReward/list`)

        if (res.data.status) {
           dispatch({type: DailyRewardActionTypes.ALLDAILYREWARD, payload: res.data.data})
        }
    } catch (err) {
        console.log(`fetch all daily reward failed`)

    }
}





// admin create daily reward
export const createDailyReward = (dailyRewardParameter: any, onSuccess: Function, onError: Function) => async(dispatch: any) => {
    try {
        const res = await api.post(`/admin/dailyReward/create`, dailyRewardParameter)
        if (res.data.status) {
  
            dispatch(fetchAllDailyReward(
                // {year: dailyRewardParameter.year, month: dailyRewardParameter.month }
                ))
            onSuccess(res.data.msg)
        }
    } catch (err: any) {
        console.log(`create daily reward failed`, err.response.data.msg)
        onError(err.response.data.msg)
    }
}




// admin update daily reward for specific year month and day
export const updateDailyReward = (dailyRewardParameter: any, onSuccess: Function, onError: Function) => async(dispatch: any) => {
    try {
        const res = await api.patch(`/admin/dailyReward/update`, dailyRewardParameter)
        if (res.data.status) {
  
            dispatch(fetchAllDailyReward(
                // {year: dailyRewardParameter.year, month: dailyRewardParameter.month }
                ))
            onSuccess(res.data.msg)
        }
    } catch (err: any) {
        console.log(`create daily reward failed`, err.response.data.msg)
        onError(err.response.data.msg)
    }
}


