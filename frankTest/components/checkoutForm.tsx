import { LinkAuthenticationElement, PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js"
import type { StripeElements, StripeError, StripePaymentElementOptions } from "@stripe/stripe-js"
import { useEffect, useState } from "react"
import useAlertModel from "../hook/useAlertModel"

const CheckoutForm = () => {
    const stripe = useStripe()
    const elements:StripeElements = useElements() as StripeElements
    const [message, setMessage] = useState<string | undefined>(undefined)
    const [isLoading, setIsLoading] = useState(false)
    const [clientSecret, setClientSecret] = useState<null | undefined | string>(undefined)
    const useAlert = useAlertModel()

    useEffect(() => {
        if(!stripe) {
            return
        }
        console.log("client se cehck==> ", clientSecret)
        // const clientSecret = new URLSearchParams(window.location.search).get("payment_intent_client_secret")
        if(!clientSecret) {
            return
        }
        
        stripe.retrievePaymentIntent(clientSecret).then(({paymentIntent}) => {
            switch(paymentIntent?.status) {
                case "succeeded":
                    setMessage("Payment succeeded!")
                    break;
                case "processing":
                    setMessage("Your payment is processing.")
                    break;
                case "requires_payment_method":
                    setMessage("Your payment was not successful, please try again.")
                    break;
                default:
                    setMessage("Something went wrong.")
                    break;
            }
        })        
    }, [stripe, clientSecret])

    useEffect(() => {
        if(message) {
            useAlert.openAlert()
        }
    }, [message])


    const handleSubmit = async (e:any) => {

        e.preventDefault()

        if(!stripe || !elements) {
            return
        }

        setIsLoading(true)

        // confirm payment
        const result = await stripe?.confirmPayment({
            elements,
            redirect: "if_required",
            // confirmParams: {
            //     // this will redirect to client's payment completion page
            //     return_url: "http://localhost:3000/test/testPage"
            // }
        })

        const {error, paymentIntent} = result
        setClientSecret(error?.payment_intent?.client_secret || paymentIntent?.client_secret)

        // handle error
        if(error?.type === "card_error" || error?.type === "validation_error" || error?.type === "invalid_request_error") {
            setMessage(error?.message)
        } else if(error) {
            console.log(error)
            setMessage("An unexpected error occurred")
        }

        setIsLoading(false)
    }

    const paymentElementOptions:StripePaymentElementOptions = {
        layout: "tabs"
    }

    return(
        <div>
            {
                useAlert.alertModel(message)
            }
           
            <form id="payment-form" onSubmit={handleSubmit}>
            {/* <LinkAuthenticationElement
                id="link-authentication-element"
            /> */}
            <PaymentElement id="payment-element" options={paymentElementOptions}/>

            <button disabled={isLoading || !stripe || !elements} id="submit">
                <span id="button-text">
                    {isLoading ? <div className="spinner" id="spinner"></div> : "Pay now"}
                </span>
            </button>

            {message && <div id="payment-message">{message}</div>}
        </form>
        </div>

    )
}
export default CheckoutForm