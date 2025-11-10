export const AdminSettingActionTypes = {
    ISOPENDRAWER: "isOpenDrawer",
}


// admin open drawer api
export const sendOpenDrawer = (dispatch: any, openDrawer: boolean) => {
    dispatch({type: AdminSettingActionTypes.ISOPENDRAWER, payload: openDrawer})
  
}
