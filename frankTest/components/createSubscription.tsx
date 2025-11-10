import { styled } from "@mui/system"
import axios from "axios"
import { useState } from "react"

const CreateSubscriptionUrl = 'http://localhost:8080/v2/claclaws/test/create-customized-product'
const StyledCreateSubscription = styled('div')`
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

const CreateSubscription = ({setStep, setClientSecret, setPriceId, setCustomerId}: {setStep:any, setClientSecret:any, setPriceId:any, setCustomerId:any}) => {
    const [amount, setAmount] = useState('')
    const [text, setText] = useState('')
    const [selection, setSelection] = useState('oneTime')
    
    const handleSubmit = async(event:any) => {
        event.preventDefault()
        const productName = "Donation Plan"
        const data = {productName, selection, amount, email:text}
        axios.post(CreateSubscriptionUrl, data)
        .then(data => {            
            setStep(2)
            setClientSecret(data.data.data)
            // setPriceId(data.data.data.priceId)
            // setCustomerId(data.data.data.customerId)
        })
        .catch(err => console.log("err check ===> ", err))
        console.log('submit')
    }
    const handleChange = (e:any) => {
        // console.log("selected check ===> ", e.target.value)
        setSelection(e.target.value)
    }
    return (
        <StyledCreateSubscription>
            <form onSubmit={handleSubmit}>
                <select className="select" onChange={(e) => handleChange(e)} value={selection}>
                    <option value="oneTime" >one time donation</option>
                    <option value="oneMonth">donation per month</option>
                    <option value="oneYear">donation per year</option>
                </select>

                <input
                    type="number"
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    placeholder="Enter amount in CAD"
                    className="donationAmount"
                />

                <input
                    type="text"
                    value={text}
                    onChange={e => setText(e.target.value)}
                    placeholder="Enter your email address"
                    className="donationAmount"
                />
                {/* <CardElement/> */}
                <button type="submit" className="btn">NEXT</button>
            </form>
        </StyledCreateSubscription>
    )
}

export default CreateSubscription