import { Elements } from '@stripe/react-stripe-js'
import {Appearance, StripeElementsOptions, loadStripe} from '@stripe/stripe-js'
import axios from 'axios'
import { useEffect, useState } from 'react'
import CheckoutForm from './checkoutForm'

function getDomain() {
    switch (process.env.NODE_ENV) {
        case 'development':
            return process.env.NEXT_PUBLIC_DEV_DOMAIN            
        case 'production':
            return process.env.NEXT_PUBLIC_PRO_DOMAIN
        default: 
            return "missing env"
    }
}

interface ConstantsProps {
    domain: string,
    paymentAPIs: {
        paymentIntentAPI: string
    }
}
const constants:ConstantsProps = {
    domain: getDomain() || "",
    paymentAPIs: {
        paymentIntentAPI: '/test/create-payment-intent'
    }   
}
// Make sure to call loadStripe outside of component to avoid
// recreating the stripe object on every render
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "")

const PaymentTest = () => {
    const [clientSecret, setClientSecret] = useState("")

    // Create PaymentIntent as soon as the page loads
    useEffect(() => {
        const items:any[] = []
        axios.post(constants.domain + constants.paymentAPIs.paymentIntentAPI, items)
        .then(res => {setClientSecret(res.data.data)})
        .catch(err => {console.log("err check ===> ", err)})
    }, [])

    const appearance:Appearance = {
        theme: 'stripe'
    }
    const options:StripeElementsOptions = {
        clientSecret,        
        appearance
    }

    return(
        <div>
            {
                clientSecret && (
                    <Elements options={options} stripe={stripePromise}>
                        <CheckoutForm/>
                    </Elements>
                )
            }
        </div>
    )
}
export default PaymentTest