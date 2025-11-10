import { api } from "../api"

export const ExtraRewardActionTypes = {
    ALLEXTRAREWARD: 'allExtraReward'


}




// list all extra reward rule
export const fetchAllExtraReward = () => async (dispatch: any) => {
    try {
        const res = await api.get(`/admin/extraReward/list`)

        if (res.data.status) {
           dispatch({type: ExtraRewardActionTypes.ALLEXTRAREWARD, payload: res.data.data})
        }
    } catch (err) {
        console.log(`fetch all extra reward failed`)

    }
}

// admin create extra reward
export const createExtraReward = (extraRewardData: any, onSuccess: Function, onError: Function) => async(dispatch: any) => {
    try {
        const res = await api.post(`/admin/extraReward/create`, extraRewardData)
        if (res.data.status) {
            dispatch(fetchAllExtraReward())
            onSuccess(res.data.msg)
        }
    } catch (err: any) {
        console.log(`create extra reward failed`, err.response.data.msg)
        onError(err.response.data.msg)
    }
}

