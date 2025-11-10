import { AnnouncementActionTypes } from "../actions/announcementActions"


const defaultState = {
    allAnnouncement: [],
    allActiveAnnouncement: [],
    currentAnnouncement: [],
    currentPage: 1,
    totalPage: 1,
    totalData: 0,
}

const announcementReducer = (state = defaultState, action: any) => {
    switch (action.type) {
        case (AnnouncementActionTypes.ALLANNOUNCEMENT):
            return { 
                ...state, 
                currentPage: action.payload.currentPage || defaultState.currentPage,
                totalPage: action.payload.totalPage || defaultState.totalPage,
                totalData: action.payload.totalData || defaultState.totalData,
                allAnnouncement: action.payload.data,
            }

        case (AnnouncementActionTypes.ALLACTIVEANNOUNCEMENT):
            return { ...state, allActiveAnnouncement: action.payload }

        case (AnnouncementActionTypes.CURRENTANNOUNCEMENT):
            return { ...state, currentAnnouncement: action.payload }
    
        default:
            return state
    }
}



export default announcementReducer
