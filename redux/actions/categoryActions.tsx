import { api } from "../api";

export const CategoryActionTypes = {
    ALLPRIZECATEGORYNAME: 'allPrizeCategoryName',
   
    
    ALLANNOUNCEMENTCATEGORYNAME: 'allAnnouncementCategoryName'
 
}

// fetch All Category Name by Type Prize
export const fetchAllCategoryNameByTypePrize = () => async (dispatch: any) => {
    try {
        const res = await api.get(`/admin/category/list`,  { params: { type: 'prize' } });


        // dispatch({ type: CategoryActionTypes.ALLPRIZECATEGORYNAME, payload: res.data.data });
        if (res.data?.status) {
            dispatch({ type: CategoryActionTypes.ALLPRIZECATEGORYNAME, payload: res.data.data });
            return res.data.data
        }
    } catch (e) {
        console.log(`fetch All Category Name by Type Prize`, e)
    }
}

// fetch All Category Name by Type Announcement
export const fetchAllCategoryNameByTypeAnnouncement = () => async (dispatch: any) => {
    try {
        const res = await api.get(`/admin/category/list`,  { params: { type: 'announcement' } });
     
        if (res.data?.status) {
            dispatch({ type: CategoryActionTypes.ALLANNOUNCEMENTCATEGORYNAME, payload: res.data.data });
        }
    } catch (e) {
        console.log(`fetch All Category Name by Type Announcement`, e)
    }
}


// add Announcement Category

export const addAnnouncementCategory = (announcementCategoryData: any, onSuccess: Function, onError: Function) => async (dispatch: any) => {
    try {
        const res = await api.post('/admin/category/create',  announcementCategoryData )
        if (res.data) {
            await dispatch(fetchAllCategoryNameByTypePrize())
            if (res.data.status) {
                return onSuccess(res.data?.msg || 'Category created')
            }
            return onError(res.data?.msg || 'Error creating category')
        }
    } catch (e) {
        return onError('Category cannot be created.')
    }
    return false
}




// addPrizeCategory

export const addPrizeCategory = (prizeCategoryData: any, onSuccess: Function, onError: Function) => async (dispatch: any) => {
    console.log(`prizeCategoryData`, prizeCategoryData)
    try {
        const res = await api.post('/admin/category/create', prizeCategoryData )
        if (res.data.status) {
            console.log(`res.data.data`, res.data.data)
            await dispatch(fetchAllCategoryNameByTypePrize())
            return onSuccess(res.data?.msg || 'Category created')
        }
    } catch (e: any) {
    
        return onError('Error creating category')
    }
    return false
}



// deleteCategoryNameById

export const deleteCategoryNameById = (categoryId: string, onSuccess: Function, onError: Function) => async (dispatch: any) => {
    try{
        const res = await api.delete(`/admin/category/delete/${categoryId}`)

        if(res.data.status){
            await dispatch(fetchAllCategoryNameByTypePrize())
            return onSuccess(res.data.msg)
        }
    }catch(e: any){
        return onError(e?.msg || 'Category cannot be deleted.')
    }
}


// updateCategoryNameById

export const updateCategoryNameById = (updatedCategoryData: any ,onSuccess: Function, onError: Function) => async (dispatch: any) => {
    try{
     
        const res = await api.patch(`/admin/category/update`, updatedCategoryData)
 
        if(res.data.status){
            const kkk = await dispatch(fetchAllCategoryNameByTypePrize())
       


            return onSuccess(res.data.msg)
          
        }
    }catch(e: any){
        return onError(e?.msg || 'Category cannot be updated')
    }
}


