import axios from "axios";
import {v1 as uuid} from 'uuid';
const ServerBaseURL = 'https://qvcj88oc8b.execute-api.ca-central-1.amazonaws.com/staging/v2/claclaws'

// const ServerBaseURL = "http://localhost:8080/v2/claclaws"


const apiConfig = {
    timeout: 30000,
    baseURL: ServerBaseURL,
    adapter: ['xhr', 'http', 'https'],
}

const api = axios.create(apiConfig);

// Store Registeration Details

export const registerDetails = (registerData: any) => async (dispatch: any) => {
    try {
        const res=await api.post('/user/sendOtp',{
            email: registerData.email
        })

        dispatch({ type: "registerDetails", payload: registerData })
        dispatch({ type: "otpDetails", payload: res.data })
        return res;
    } catch (err) {
        console.log('Error in Register Details')
    }
}

// Axios function for Signup Api

export const signUpRequest=async (data:any)=>{
    try{
        const result=await api.post('/user/signUp',{
            email: data.email,
            name: data.name,
            password: data.password,
            password2: data.password2,
            otp: data.otp,
            address: data.address,
            postalCode: data.postalCode
        });
        return await result;
    }
    catch(err){
        return err
    }
}

