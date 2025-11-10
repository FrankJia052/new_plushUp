import { Elements } from "@stripe/react-stripe-js"
import { Appearance, StripeElementsOptions, loadStripe } from "@stripe/stripe-js"
import { ReactNode, useMemo, useState } from "react"
import CreateSubscription from "./createSubscription"
import PaySubscription from "./paySubscription"

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "")

const StripeProvider = ({clientSecret, children}: {clientSecret: string, children: ReactNode}) => {
    const appearance:Appearance = {
        theme: 'stripe'
    }
    const options:StripeElementsOptions = {
        clientSecret,        
        appearance
    }
    return (
        <Elements stripe={stripePromise} options={options}>
            {children}
        </Elements>
    )
}

const PaymentTest3 = () => {
    const [step, setStep] = useState(1)
    const [clientSecret, setClientSecret] = useState<string>('')
    const [priceId, setPriceId] = useState('')
    const [customerId, setCustomerId] = useState('')

    const renderedComponent = useMemo(() => {
        switch(step) {
            case 1:
                return <CreateSubscription setStep={setStep} setClientSecret={setClientSecret} setPriceId={setPriceId} setCustomerId={setCustomerId}/>
            case 2:
                return (
                    <StripeProvider clientSecret={clientSecret}>
                        <PaySubscription priceId={priceId} customerId={customerId}/>
                    </StripeProvider>
                )
            default:
                return <></>
        }
    }, [step])

    return renderedComponent
}

export default PaymentTest3