import axios from "axios";

const apiConfig = {
    timeout: 30000,
    baseURL: process.env.NEXT_PUBLIC_FRONTEND_ENV === 'dev'? process.env.NEXT_PUBLIC_DEV_DOMAIN : process.env.NEXT_PUBLIC_PRO_DOMAIN,
    adapter: ['xhr', 'http', 'https'],
}

export const api = axios.create(apiConfig);

// const axios = require('axios').default

// const apiConfig = {
//     timeout: 1000,
//     baseURL: process.env.NEXT_PUBLIC_FRONTEND_ENV === 'dev'? process.env.NEXT_PUBLIC_DEV_DOMAIN : process.env.NEXT_PUBLIC_PRO_DOMAIN,
//     adapter: ['xhr', 'http', 'https'],
// }

// const api = axios.create(apiConfig);

// const MAX_REQUESTS_COUNT = 5
// const INTERVAL_MS = 10
// let PENDING_REQUESTS = 0


// api.interceptors.request.use(function (config: any) {
//     return new Promise((resolve, reject) => {
//       let interval = setInterval(() => {

//         if (PENDING_REQUESTS < MAX_REQUESTS_COUNT) {
//             console.log(`PENDING_REQUESTS`, PENDING_REQUESTS)
//           PENDING_REQUESTS++
//           clearInterval(interval)
//           resolve(config)
//         } else{
//             console.log(`too many requests`)
//             throw 'too many request'
//         }
//       }, INTERVAL_MS)
//     })
//   },
//   function (error: any) {
//     // Do something with request error
//     return Promise.reject(error);
//   })

//   api.interceptors.response.use(function (response: any) {
//     PENDING_REQUESTS = Math.max(0, PENDING_REQUESTS - 1)
//     return Promise.resolve(response)
//   }, function (error: any) {
//     PENDING_REQUESTS = Math.max(0, PENDING_REQUESTS - 1)
//     return Promise.reject(error)
//   })

// //   export default api
// module.exports = { api };