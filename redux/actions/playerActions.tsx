import { useSelector } from "react-redux";
import { api } from "../api";


export const PlayerActionTypes = {
    ALLPLAYERS: "allPlayers",
}

// fetchAllPlayers with onSuccess
export const fetchAllPlayersOnSuccess = (paginationParams: any, onSuccess: any, onError: any) => async (dispatch: any) => {
    try {
        const res = await api.get(`/admin/list`, {
            params: {...paginationParams}
        });
     
        if (res.data?.status) {
            dispatch({ type: PlayerActionTypes.ALLPLAYERS, payload: res.data.data });
            return onSuccess(res.data.msg)
        }
    } catch (e) {
        console.log(`fetch all players error`, e)
        return onError(`fetch all players error`)
    }
}


// fetchAllPlayers
export const fetchAllPlayers = (pageParams: any) => async (dispatch: any) => {
    try {
        const res = await api.get(`/admin/list`, {
            params: {...pageParams}
        });
        dispatch({ type: PlayerActionTypes.ALLPLAYERS, payload: res.data.data });
       
    } catch (e) {
        console.log(`fetch all players error`, e)
    }
}

// disableOnePlayerById
export const disableOnePlayerById = (id: any, pageParams:any, onSuccess: Function, onError: Function) => async (dispatch: any) => {
    try {
        const res = await api.patch(`/admin/disable/${id}`);
        if (res.data.status) {
            dispatch(fetchAllPlayers(pageParams))
            return onSuccess(res.data.msg)
        }
    } catch (e) {
        console.log(`disable one player failed`, e)
        return onError(`disable one player failed`)
    }
}

// enableOnePlayerById
export const enableOnePlayerById = (id: any, pageParams:any, onSuccess: Function, onError: Function) => async (dispatch: any) => {
    try {
        const res = await api.patch(`/admin/enable/${id}`);
        if (res.data.status) {
            dispatch(fetchAllPlayers(pageParams))
            return onSuccess(res.data.msg)
        }

    } catch (e) {
        console.log(`enable one player failed`, e)
        return onError(`enable one player failed`)
    }
}