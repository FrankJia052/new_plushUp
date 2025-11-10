import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'


import axios from "axios";
const ServerBaseURL = 'https://qvcj88oc8b.execute-api.ca-central-1.amazonaws.com/staging/v2/claclaws'
const apiConfig = {
    timeout: 30000,
    baseURL: ServerBaseURL,
}
const api = axios.create(apiConfig);


export interface CounterState {
  value: number
}

const initialState: CounterState = {
  value: 0,
}

export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
      // Redux Toolkit allows us to write "mutating" logic in reducers. It
      // doesn't actually mutate the state because it uses the Immer library,
      // which detects changes to a "draft state" and produces a brand new
      // immutable state based off those changes
      state.value += 1
    },
    decrement: (state) => {
      state.value -= 1
    },
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload
    },
  },
})

// Action creators are generated for each case reducer function
export const { increment, decrement, incrementByAmount } = counterSlice.actions

export default counterSlice.reducer


// export const fetchAllPlayersOnSuccess = (onSuccess: any) => async (dispatch: any) => {
//   try {
//       const res = await api.get(`/admin/list`);
//       dispatch({ type: 'allPlayers', payload: res.data.payload });
//       if (res.data?.status) {
//           return onSuccess('fetch All Players Successfully')
//       }
//   } catch (e) {
//       console.log(`fetch all players error`, e)
//   }
// }