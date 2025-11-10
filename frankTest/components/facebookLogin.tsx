import { styled } from "@mui/system"
import Link from "next/link"

const StyledFacebookLogin = styled('div')`
    .facebookLogin {
        background: lightblue;
        padding: 0.5rem 2rem;
    }
`

const facebooklogin = process.env.NEXT_PUBLIC_FRONTEND_ENV === 'dev'? `http://localhost:8080/v2/claclaws/public/login/facebook`:`https://wadxafb8vc.execute-api.ca-central-1.amazonaws.com/dev/v2/claclaws/public/login/google/uri`

const FacebookLogin = () => {
    return (
        <StyledFacebookLogin>
            <Link href={facebooklogin} className="facebookLogin">
                <button>Facebook Login</button>
            </Link>
        </StyledFacebookLogin>
    )
}

export default FacebookLogin