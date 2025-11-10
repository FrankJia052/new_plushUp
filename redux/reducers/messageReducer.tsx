import { MessageActionTypes } from "../actions/messageActions"

const defaultState = {

 
    message: [],
    errorMessage: [],
    isSuccessMessage: true

}






const messageReducer = (state = defaultState, action: any) => {
    switch (action.type) {
   

        case (MessageActionTypes.SENDMESSAGE):
            const messageStorage = [...state.message, action.payload]
            return { ...state, message: messageStorage}

        case (MessageActionTypes.SENDERRORMESSAGE):
            const errorMessageStorage = [...state.errorMessage, action.payload]
            return { ...state, errorMessage: errorMessageStorage}

        case (MessageActionTypes.ISSUCCESSMESSAGE):
        return {...state, isSuccessMessage: action.payload}

        default:
            return state
    }
}

export default messageReducer



