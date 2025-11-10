export const UserSettingActionTypes = {
    ChangeDraggableDialogFS: "ChangeDraggableDialogFS",
    SetDraggableDialogFS: "SetDraggableDialogFS",
}


export const getBasicHash = () => Math.random().toString(16).substring(2, 10)

const defaultState = {
    draggableDialogTrigger: false,
    draggableDialogFS: false,
    draggableDialogFSHash: getBasicHash(),
}


const userSettingReducer = (state = defaultState, action: any) => {
    switch (action.type) {

        case UserSettingActionTypes.ChangeDraggableDialogFS:
            return {...state, draggableDialogTrigger: action.payload }
    
        case UserSettingActionTypes.SetDraggableDialogFS:
            return { ...state, draggableDialogFS: action.payload, draggableDialogFSHash: getBasicHash() }

        default:
            return state
    }
}



export default userSettingReducer
