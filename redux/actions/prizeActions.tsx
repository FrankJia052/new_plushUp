import { api } from "../api";


export const PrizeActionTypes = {
    ALLPRIZES: "allPrizes",
    CURRENTPRIZE: "currentPrize"
}

// createPrize
export const createPrize = (newPrize: any, pageParams: any, onSuccess: any, onError: any) => async (dispatch: any) => {
    try {
        const newPageParams = {...pageParams, currentPage: 1}
        const res = await api.post(`/admin/prize/create`, newPrize)
        if(res.data.status){
            dispatch(fetchAllPrize(newPageParams))
            return onSuccess(res.data.msg)
        }
    }catch (e){
        console.log(`edit prize failed`, e)
        return onError(`create prize failed`)
    }
}

export const editPrize = (updatedPrize: any, pageParams:any, onSuccess: any, onError: any) => async (dispatch: any) => {
    try {
        const res = await api.patch(`/admin/prize/update`, updatedPrize)
        if(res.data.status){
            dispatch(fetchAllPrize(pageParams))
            return onSuccess(res.data.msg)
        }
    }catch (e){
        console.log(`edit prize failed`, e)
        return onError(`edit prize failed`)
    }
}

// List Price Api on success

export const fetchAllPrizeOnSuccess = (paginationParams: any, onSuccess: any, onError: any) => async (dispatch: any) => {
    try {
        const res = await api.get('/admin/prize/view',  { params: { ...paginationParams }})
      
        if (res.data?.status) {
            dispatch({ type: PrizeActionTypes.ALLPRIZES, payload: res.data.data })
            return onSuccess(res.data.msg)
        }
      
    }
    catch (err) {
        console.log('Fetch all Prizes error ', err)
        return onError(`Fetch all Prizes error`)
    }
}


// List Price Api

export const fetchAllPrize = (pageParams: any) => async (dispatch: any) => {
    try {
        const res = await api.get('/admin/prize/view',  { params: { ...pageParams  } })
        dispatch({ type: PrizeActionTypes.ALLPRIZES, payload: res.data.data })
    }
    catch (err) {
        console.log('Fetch all Prizes error ', err)
    }
}


export const fetchOnePrizeById=(prizeId: any, cb: any)=> async(dispatch:any)=>{
    if(!prizeId){
        return
    }
    try{
        const res=await api.get(`/admin/prize/view/${prizeId}`)      
        if(res.data.status){
            dispatch({ type: PrizeActionTypes.CURRENTPRIZE, payload:res.data.data})
            cb(true)
            return
        }
        cb(false, 'Error fetch prize')
    }
    catch(err: any){
        console.log('Fetch current Prize error ',err)
        cb(false, err.message)
    }
}


