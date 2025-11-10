import { styled } from "@mui/system"
import axios from "axios"
import { useRef } from "react"

const StyledRegisterTest = styled('div')`
    display: inline-block;
    border: 1px solid black;
    padding: 1rem;
    margin: 1rem;
    width: 20rem;

    .signInForm {
        display: flex;
        flex-direction: column;

        .email,
        .password,
        .userName,
        .birth,
        .otpInput {
            display: flex;
            gap: 0.5rem;

            input {
                width: 100%
            }
        }
    
        .loginButton1,
        .sendOtpBtn {
            padding: 0.5rem;
            background-color: lightblue
        }
    }
`
const claclawsRegister = process.env.NEXT_PUBLIC_FRONTEND_ENV === 'env'? 'http://localhost:8080/v2/claclaws/public/signUp':'https://wadxafb8vc.execute-api.ca-central-1.amazonaws.com/dev/v2/claclaws/public/signUp'
const sendOtpUrl = process.env.NEXT_PUBLIC_FRONTEND_ENV === 'env'? 'http://localhost:8080/v2/claclaws/public/sendOtp':'https://wadxafb8vc.execute-api.ca-central-1.amazonaws.com/dev/v2/claclaws/public/sendOtp'


const RegisterTest = () => {
    const emailRef = useRef<HTMLInputElement | null>(null)
    const handleClick = (e: any) => {
        e.preventDefault()
        console.log("email test ===> ", emailRef?.current?.value)
        axios.post(sendOtpUrl, {email: emailRef.current?.value})
        .then(data => console.log("send otp success ===> ", data))
        .catch(err => console.log(err))
    }
    return (
        <StyledRegisterTest>
            <form action={claclawsRegister} method="POST" className="signInForm">
                <label className="email">
                    email:<input type="text" name="email" ref={emailRef}/>
                </label>
                <br />
                <label className="password">
                    password:<input type="password" name="password"/>
                </label>
                <br />
                <label className="userName">
                    <div>username:</div><input type="text" name="userName"/>
                </label>
                <br />
                <label className="birth">
                    <div>birth:</div><input type="text" name="birth"/>
                </label>
                <br />
                <label className="otpInput">
                    otp: <input type="text" name="otp"/>
                </label>
                <br />
                <button onClick={handleClick} className="sendOtpBtn">Send Otp First</button>
                <br />
                <input type="submit" className="loginButton1" value="Register"/>
            </form>

        </StyledRegisterTest>
    )
}

export default RegisterTest