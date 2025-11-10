import { useMediaQuery } from '@mui/material'
import { inter } from 'assets/fonts/custom'
import { motion } from 'framer-motion'
import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react'
import OTPInput from 'react-otp-input'
import AuthButton from './AuthButton'
import axios from 'axios'
import { RegisterData } from 'types/gamingwebsite'

type Props = {
    otp: string
    email: string
    setOtp: Dispatch<SetStateAction<RegisterData>>
    next: () => void
}

const RegisterOtp = ({ otp, email, setOtp, next }: Props) => {
    const md = useMediaQuery('(min-width:768px)')
    const [otpInput, setOtpInput] = useState('')

    function Countdown() {
        const [num, setNum] = useState(60);
        
        let intervalRef = useRef<ReturnType<typeof setInterval>>();
        
        const decreaseNum = () => setNum((prev) => prev > 0 ? prev - 1 : 0);
      
        useEffect(() => {
          intervalRef.current = setInterval(decreaseNum, 1000);
      
          return () => clearInterval(intervalRef.current);
        }, []);
        
        const handleClick = () => {
            axios.post(`${process.env.NEXT_PUBLIC_DOMAIN}/public/sendOtp`, { email: email }).then(res => setOtp(prev => {return {...prev, otp: res.data.data.otp}}))
        };
        
        return (
            <div className='tw-mt-6'>Didn't receive the code? <button className={`${inter.className}`} disabled={num !== 0} onClick={handleClick}>Resend</button> in {num} second(s)</div>
        );
    }

    return (
        <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 1 }}>
            <h1 className={`${inter.className} tw-text-black tw-text-xl tw-m-0 tw-pt-8 tw-pb-4`}>Verification code has been <br /> sent to your email.</h1>
            <div className={`${inter.className} tw-mb-6 tw-text-sm`}>The code will expire in 5 minutes.</div>
            <div className={`tw-overflow-auto  [&>*]:min-[370px]:tw-justify-center [&>*]:tw-gap-2 [&>*]:tw-px-4`}>
                <OTPInput
                    shouldAutoFocus
                    inputType='number'
                    containerStyle="otp"
                    inputStyle={{ outline: 'none', fontSize: '25px', border: '2px solid black', borderRadius: '12px', width: md ? '60px' : '40px', height: md ? '60px' : '40px', margin: 0 }}
                    value={otpInput}
                    onChange={(otp) => setOtpInput(otp)}
                    numInputs={6}
                    renderInput={(props) => <input {...props} />}
                />
            </div>
            <Countdown/>
            <AuthButton style={{ display: 'block', margin: '4rem auto 2rem auto' }} clickMethod={next} disabled={otpInput !== otp}>{'->'}</AuthButton>
        </motion.div>
    )
}

export default RegisterOtp