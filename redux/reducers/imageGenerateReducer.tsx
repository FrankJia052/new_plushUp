import { GenerateImageTypes } from "../actions/imageGenerateActions"


const defaultState = {
    currentImage: {},
  
}

const imageGenerateReducer = (state = defaultState, action: any) => {
    switch (action.type) {

        case (GenerateImageTypes.CURRENTIMAGE):
        return { ...state, currentImage: action.payload }

   
        default:
            return state
    }
}



export default imageGenerateReducer
