import { api } from "../api"
import { CmsPaginationTypes } from "./cmsPaginationAction"

export const AnnouncementActionTypes = {
    ALLANNOUNCEMENT: "allAnnouncement",
    ALLACTIVEANNOUNCEMENT: "allActiveAnnouncement",
    CURRENTANNOUNCEMENT: 'currentAnnouncement'
}


// create announcement
export const createAnnouncement = (announcementData: any, paginationParams: any, onSuccess: Function, onError: Function) => async (dispatch: any) => {


    try {
        const res = await api.post(`/admin/announcement/create`, announcementData)
        if (res.data.status) {
            const newPaginationParams = {...paginationParams, currentPage: 1}
            dispatch({type: CmsPaginationTypes.SET_CURRENT_PAGE, payload: 1})
           dispatch(fetchAllAnnouncement(newPaginationParams))
           dispatch(fetchAllActiveAnnouncement())
           onSuccess(res.data.msg)
        }
    } catch (err) {
        console.log(`create announcement failed`, err)
        onError(`create announcement failed`)
    }
}


// list all announcement
export const fetchAllAnnouncement = (paginationParams: any) => async (dispatch: any) => {

    try {
        const res = await api.get(`/admin/announcement`, {params: {...paginationParams}})
        if (res.data.status) {
           dispatch({type: AnnouncementActionTypes.ALLANNOUNCEMENT, payload: res.data.data})
           
        }
    } catch (err) {
        console.log(`fetch all announcement failed`)

    }
}

// list all announcement on success
export const fetchAllAnnouncementOnSuccess = (paginationParams:any, onSuccess: Function, onError: Function) => async (dispatch: any) => {

    try {
        const res = await api.get(`/admin/announcement`, {params: {...paginationParams}})
        if (res.data.status) {
            dispatch({type: AnnouncementActionTypes.ALLANNOUNCEMENT, payload: res.data.data})
           return onSuccess(res.data.msg)
          
        }
    } catch (err) {
        console.log(`fetch all announcement failed`, err)
        return onError(`fetch all announcement failed`)

    }
}

// update one announcement by id
export const updateOneAnnouncementById = (newAnnouncement: any, paginationParams: any, onSuccess: any, onError: any) => async (dispatch: any) => {
    try{
        const res = await api.patch(`/admin/announcement/update`, newAnnouncement)
        if(res.data.status){
            dispatch(fetchAllAnnouncement(paginationParams))
            dispatch(fetchAllActiveAnnouncement())
            return onSuccess(res.data.msg)
        }
    }catch(err){
        console.log(`update announcement failed`, err)
        return onError(`update announcement failed`)
    }
} 


// fetch one announcement by id
export const fetchOneAnnouncementById = (announcementId: string, cb: any) => async(dispatch: any) => {
    try{
        const res = await api.get(`/admin/announcement/${announcementId}`)
        if(res.data.status){
            dispatch({type: AnnouncementActionTypes.CURRENTANNOUNCEMENT, payload: res.data.data})
            cb(true)
            return
        }
        cb(false, 'Error fetch prize')
    }catch(err: any){
        console.log(`fetch one announcement failed`, err)
        cb(false, err.message)
    }
}


// disable one announcement by id
export const disableOneAnnouncementById = (id: string, paginationParams: any ,onSuccess: Function, onError: Function) => async (dispatch: any) => {
    try{
        const res = await api.patch(`/admin/announcement/disable/${id}`)
        if(res.data.status){
            dispatch(fetchAllAnnouncement(paginationParams))
            return onSuccess(res.data.msg)
        }
    }catch(err){
        console.log(`disable one announcement failed`, err)
        return onError(`disable one announcement failed`)
    }
}


// enable one announcement by id
export const enableOneAnnouncementById = (id: string, paginationParams: any ,onSuccess: Function, onError: Function) => async (dispatch: any) => {
    try{
        const res = await api.patch(`/admin/announcement/enable/${id}`)
        if(res.data.status){
            dispatch(fetchAllAnnouncement(paginationParams))
            return onSuccess(res.data.msg)
        }
    }catch(err){
        console.log(`enable one announcement failed`, err)
        return onError(`enable one announcement failed`)
    }
}

// list all active announcement used in homepage
export const fetchAllActiveAnnouncement = () => async (dispatch: any) => {
    try{
        const res = await api.get(`/public/announcement`)
        if(res.data.status){
            dispatch({type: AnnouncementActionTypes.ALLACTIVEANNOUNCEMENT, payload: res.data.data})
        }
    }catch(err){
        console.log(`fetch all active announcement failed`, err)
    }
}


