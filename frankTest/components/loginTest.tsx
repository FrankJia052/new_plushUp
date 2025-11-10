import { styled } from "@mui/system"
import GoogleLogin from "./googleLogin"

const StyledLoginTest = styled('div')`
    display: inline-block;
    border: 1px solid black;
    padding: 1rem;
    margin: 1rem;
    width: 20rem;

    .signInForm {
        display: flex;
        flex-direction: column;

        .email,
        .password {
            display: flex;
            gap: 0.5rem;

            input {
                width: 100%
            }
        }
    
        .loginButton1 {
            padding: 0.5rem;
            background-color: lightblue
        }
    }
`
const claclawsLogin = process.env.NEXT_PUBLIC_FRONTEND_ENV === 'dev'? 'http://localhost:8080/v2/claclaws/public/signIn':'https://wadxafb8vc.execute-api.ca-central-1.amazonaws.com/dev/v2/claclaws/public/signIn'

const LoginTest = () => {
    return (
        <StyledLoginTest>
            <form action={claclawsLogin} method="POST" className="signInForm">
                <label className="email">
                    email:<input type="text" name="email"/>
                </label>
                <br />
                <label className="password">
                    password:<input type="password" name="password"/>
                </label>
                <br />
                <input type="submit" className="loginButton1"/>
            </form>
            <br />

            <GoogleLogin/>


        </StyledLoginTest>
    )
}

export default LoginTest