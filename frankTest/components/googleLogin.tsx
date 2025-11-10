import { styled } from "@mui/system"
import Link from "next/link"

const StyledGoogleLogin = styled('div')`
    .googleLogin {
        background: lightblue;
        padding: 0.5rem 2rem;
    }
`
// const GOOGLE_OAUTH_REDIRECT_URL='http://localhost:8080/v2/claclaws/test/auth/google/callback'
// const GOOGLE_OAUTH_CLIENT_ID='1097167903159-bk6phub61bggcjd31r4co3ssnvds11os.apps.googleusercontent.com'
const googleLogin = process.env.NEXT_PUBLIC_FRONTEND_ENV === 'dev'? `http://localhost:8080/v2/claclaws/public/login/google/uri`:`https://wadxafb8vc.execute-api.ca-central-1.amazonaws.com/dev/v2/claclaws/public/login/google/uri`

const GoogleLogin = () => {
    return (
        <StyledGoogleLogin>
            <Link href={googleLogin} className="googleLogin">
                <button>Google Login</button>
            </Link>
        </StyledGoogleLogin>
    )
}

export default GoogleLogin