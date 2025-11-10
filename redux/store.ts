import {useMemo} from 'react'
import {createStore, applyMiddleware} from 'redux'
import thunk from 'redux-thunk'
import reducer from './reducers';
// import reducer from './reducer'
// const { composeWithDevTools } = require("redux-devtools/extension");
import { composeWithDevTools } from '@redux-devtools/extension';

let store: any = undefined

const initStore = (initState: any) => {
    return createStore(reducer, initState, composeWithDevTools(applyMiddleware(thunk)))
}

const initializeStore = (preloadState: any) => {
    let _store = store ?? initStore(preloadState)

    if (preloadState && store) {
        _store = initStore({...store.getState(), ...preloadState})

        store = undefined
    }
    // For SSG and SSR always create a new store
    if (typeof window === 'undefined') return _store
    // Create the store once in the client
    if (!store) store = _store
    return _store
}

export const useStore = (initialState: any) => {
    const store = useMemo(() => initializeStore(initialState), [initialState])
    return store
}

// import { applyMiddleware, createStore } from "redux";
// import thunk from 'redux-thunk'
// import reducer from './reducer'

// const bindMiddleware = middleware => {
  // if (process.env.NODE_ENV !== "production") {
  //   const { composeWithDevTools } = require("redux-devtools-extension");
    // 开发模式打印redux信息
  //   const { logger } = require("redux-logger");
  //   middleware.push(logger);
  //   return composeWithDevTools(applyMiddleware(...middleware));
  // }
//   return applyMiddleware(...middleware);
// };

// export function useStore(initialState = {}) {
//   const store = createStore(reducer, initialState, applyMiddleware(thunk));
//   return store;
// }

// export useStore;

