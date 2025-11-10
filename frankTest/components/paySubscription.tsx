import { styled } from "@mui/system"
import { PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js"
import {  StripeElements, StripePaymentElementOptions } from "@stripe/stripe-js"

const StyledPaySubscription = styled('div')`
    form {
        margin: 1rem;
        width: 30rem;
        border: 1px solid black;
        display: flex;
        flex-direction: column;
        gap: 1rem;
        padding: 1rem;

        .select {
            padding: 0.4rem;
            border: 1px solid black;
        }

        .donationAmount {
            border: 1px solid black;
            padding: 0.4rem;
        }

        .btn {
            margin: 0 auto;
            width: 50%;
            padding: 0.3rem;
            background-color: skyblue;
        }
    }
`

const paymentElementOptions:StripePaymentElementOptions = {
    layout: "tabs"
}

const PaySubscription = ({priceId, customerId}: {priceId:string, customerId:string}) => {
    const stripe = useStripe()
    const elements = useElements() as StripeElements

    const handlePayment = async (event:any) => {
        event.preventDefault()

        const result = await stripe?.confirmPayment({
            elements,
            redirect: "if_required"
        })

        console.log('submit')
    }


    return (
        <StyledPaySubscription>
            <form onSubmit={handlePayment}>
                <PaymentElement options={paymentElementOptions}/>
                {/* <CardElement/> */}
                <button type="submit" disabled={!stripe} className="btn">PAY</button>
            </form>
        </StyledPaySubscription>
    )
}

export default PaySubscription