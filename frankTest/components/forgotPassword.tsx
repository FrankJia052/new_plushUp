import { styled } from "@mui/system"

const StyledForgotPasswordTest = styled('div')`
    display: inline-block;
    border: 1px solid black;
    padding: 1rem;
    margin: 1rem;
    width: 20rem;

    .resetPwdForm {
        display: flex;
        flex-direction: column;

        .newPwd,
        .newPwd2 {
            display: flex;
            gap: 0.5rem;

            input {
                width: 100%
            }
        }
    
        .resetPwd {
            padding: 0.5rem;
            background-color: lightblue
        }
    }
`
const claclawsLogin = process.env.NEXT_PUBLIC_FRONTEND_ENV === 'dev'? 'http://localhost:8080/v2/claclaws/public/signIn':'https://wadxafb8vc.execute-api.ca-central-1.amazonaws.com/dev/v2/claclaws/public/signIn'

const ForgotPasswordTest = () => {
    return (
        <StyledForgotPasswordTest>
            <form action={claclawsLogin} method="POST" className="resetPwdForm">
                <label className="newPwd">
                    new password:<input type="text" name="password1"/>
                </label>
                <br />
                <label className="newPwd2">
                    re-type passowrd:<input type="text" name="password2"/>
                </label>
                <br />
                <input type="submit" className="resetPwd"/>
            </form>
            <br />
        </StyledForgotPasswordTest>
    )
}

export default ForgotPasswordTest