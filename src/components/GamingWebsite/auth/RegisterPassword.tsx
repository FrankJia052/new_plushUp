import { inter } from "assets/fonts/custom"
import AuthButton from "./AuthButton"
import InputField from "./InputField"
import { ChangeEvent, ReactNode, useMemo, useRef, useState } from "react"
import { AnimatePresence, motion } from 'framer-motion'
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';

type Props = {
    password: string
    confirmPassword: string
    inputChange: (e: ChangeEvent<HTMLInputElement>) => void
    confirmPasswordChange: (e: ChangeEvent<HTMLInputElement>) => void
    next: () => void
}

type IconProps = {
    children: ReactNode
}

function RegisterPassword ({ password, confirmPassword, inputChange, confirmPasswordChange, next }: Props) {
    const inputRef = useRef<HTMLInputElement>(null)
    const [visible, setVisible] = useState(false)
    const [confirmVisible, setconfirmVisible] = useState(false)

    const toggle = () => {
        setVisible(!visible)
        inputRef.current?.focus()
    }

    const validation = [
        {
            text: 'Password is at least 8 characters long.',
            regex: /^.{8,}$/
        },
        {
            text: 'Password should contain at least one number and one character.',
            regex: /^(?=.*[A-Za-z])(?=.*\d).+$/
        },
        {
            text: 'Password should contain at least one special character.',
            regex: /(?=.*[\W_])/
        }
    ]

    const validateLength = validation[0].regex.test(password)
    const validateCharNum = validation[1].regex.test(password)
    const validateSpecialChar = validation[2].regex.test(password)
    const validate = validateLength && validateCharNum && validateSpecialChar && password === confirmPassword

    /* eslint-disable react/display-name */
    const Icon = useMemo(() => ({ children }: IconProps) => {
        return (
            <motion.div exit={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 5 }}>{children}</motion.div>
        )
    }, [validateLength, validateCharNum, validateSpecialChar])

    return (
        <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 1 }}>
            <h1 className={`${inter.className} tw-text-black tw-text-xl tw-m-0 tw-pt-8 tw-pb-4`}>Choose a password</h1>
            <div className={`${inter.className} tw-mb-6 tw-text-sm`}>Make sure it's a good one.</div>
            <div className="tw-relative">
                <InputField ref={inputRef} type={visible ? 'text' : 'password'} label="PASSWORD" value={password} name="password" onChange={inputChange} />
                <div className="tw-absolute tw-top-1/2 tw-right-2 -tw-translate-y-1/2 tw-cursor-pointer" onClick={toggle}>{visible ? <VisibilityOffIcon /> : <VisibilityIcon />}</div>
            </div>
            <div className={`tw-text-left tw-mt-4 tw-mb-8 tw-text-xs/snug ${inter.className}`}>
                {validation.map(i => (
                    <div key={i.text} className="tw-flex tw-items-center tw-gap-2 tw-mb-2 last:tw-mb-0">
                        <AnimatePresence>
                            {i.regex.test(password) ?
                                <Icon>
                                    <CheckCircleOutlinedIcon sx={{ color: '#06F0F6' }} />
                                </Icon> :
                                <Icon>
                                    <CancelOutlinedIcon />
                                </Icon>}
                        </AnimatePresence>
                        <div>{i.text}</div>
                    </div>
                ))}
            </div>
            <div className="tw-relative">
                <InputField type={confirmVisible ? 'text' : 'password'} label="CONFIRM PASSWORD" value={confirmPassword} name="confirm password" onChange={confirmPasswordChange} />
                <div className="tw-absolute tw-top-1/2 tw-right-2 -tw-translate-y-1/2 tw-cursor-pointer" onClick={()=> setconfirmVisible(!confirmVisible)}>{confirmVisible ? <VisibilityOffIcon /> : <VisibilityIcon />}</div>
            </div>
            <AuthButton style={{ display: 'block', margin: '4rem auto 2rem auto' }} disabled={!validate} clickMethod={next}>{'->'}</AuthButton>
        </motion.div>
    )
}

export default RegisterPassword