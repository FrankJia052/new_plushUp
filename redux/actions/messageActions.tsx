export const MessageActionTypes = {
    SENDMESSAGE: "sendMessage",
    SENDERRORMESSAGE: "sendErrorMessage",
    ISSUCCESSMESSAGE: "isSuccessMessage"
}


// sendSuccessMessage api
export const sendSuccessMessage = (dispatch: any, message: string) => {
    dispatch({type: MessageActionTypes.SENDMESSAGE, payload: message})
    dispatch({type: MessageActionTypes.ISSUCCESSMESSAGE, payload: true})
}

// sendErrorMessage api
export const sendErrorMessage = (dispatch: any, message: string) => {
    dispatch({type: MessageActionTypes.SENDERRORMESSAGE, payload:message})
    dispatch({type: MessageActionTypes.ISSUCCESSMESSAGE, payload: false})
}

