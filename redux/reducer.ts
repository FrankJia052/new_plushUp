import { combineReducers } from 'redux'

import _ from 'lodash';
// example for redux


export const getBasicHash = () => Math.random().toString(16).substring(2, 10)

const defaultState = {
    allPlayers: [],
    allBundles: [],
    allPrizes: [],
    
    currentPrize: [],

  draggableDialogTrigger: false,
    draggableDialogFS: false,
    draggableDialogFSHash: getBasicHash(),
    toggleMenuModal: false,

    registerData:{},
    otpDetails:{},

    error: [],
    message: [],
    errorMessage: [],
    isSuccessMessage: true

}

const counter = (state = defaultState, action: any) => {
    switch (action.type) {
  
     
        case ('registerDetails'):
            return { ...state,registerData:action.payload}

        case ('otpDetails'):
                return { ...state,otpDetails:action.payload}


        default:
            return state
    }
}



export default combineReducers({ counter })
