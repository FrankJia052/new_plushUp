import { CategoryActionTypes } from "../actions/categoryActions"


const defaultState = {
    allPrizeCategoryName: []

}






const categoryReducer = (state = defaultState, action: any) => {
    switch (action.type) {
        case CategoryActionTypes.ALLPRIZECATEGORYNAME:
          
            return { ...state, allPrizeCategoryName: action.payload}
   



        default:
            return state
    }
}

export default categoryReducer



