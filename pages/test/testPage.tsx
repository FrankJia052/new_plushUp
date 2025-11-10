import { styled } from '@mui/system'
import LoginTest from '../../frankTest/components/loginTest'
import RegisterTest from '../../frankTest/components/registerTest'
import ForgotPasswordTest from '../../frankTest/components/forgotPassword'
import PaymentTest from '../../frankTest/components/paymentTest'
import Link from 'next/link'
const StyledTestPage = styled('div')`
    background-color: #f5f5f5;
    height: 100vh;
`

const testPage = () => {

    return (
        <StyledTestPage>
            <div style={{float: 'left'}} >
                <LoginTest />
            </div>
            <div style={{float: 'left'}}>
                <RegisterTest />
            </div>
            <div>
                <ForgotPasswordTest/>
            </div>
            <div>
                <Link href={'http://localhost:3000/test/stripeTest'}>Checkout Page</Link>             
            </div>
        </StyledTestPage>
    )
}
export default testPage