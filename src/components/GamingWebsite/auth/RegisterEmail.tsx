import { inter } from "assets/fonts/custom"
import InputField from "./InputField"
import AuthButton from "./AuthButton"
import Link from "next/link"
import { ChangeEvent } from "react"
import { motion } from 'framer-motion'

type Props = {
    // visible: boolean
    email: string,
    inputChange: (e: ChangeEvent<HTMLInputElement>) => void
    next: () => void
}

const RegisterEmail = ({ email, inputChange, next }: Props) => {
    const validateEmail = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)

    return (
        <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 1 }}>
            <h1 className={`${inter.className} tw-text-black tw-text-xl tw-m-0 tw-pt-8 tw-pb-8`}>What's your email?</h1>
            {/* <h2 className={`${inter.className} tw-text-[#7a7a7a] tw-text-lg tw-m-0 tw-pb-12`}>Used for signing in to all our games.</h2> */}
            <div className='tw-mb-8'>
                <InputField
                    type="email"
                    value={email}
                    label="EMAIL"
                    onChange={inputChange} name='email' />
            </div>
            <div>
                <div className={`${inter.className} tw-text-[#7a7a7a] tw-text-xs`}>YOU CAN ALSO CREATE AN ACCOUNT WITH</div>
                <div className='tw-flex tw-gap-4 [&>*]:tw-flex-1 [&>*]:tw-bg-gray-200 tw-my-4'>
                    <div>1</div>
                    <div>2</div>
                    <div>3</div>
                    <div>4</div>
                </div>
            </div>
            <AuthButton style={{ display: 'block', margin: '2rem auto' }} clickMethod={next} disabled={!validateEmail}>{'->'}</AuthButton>
            <Link href='/login'>
                <span className={`${inter.className} tw-text-black`}>ALREADY HAVE AN ACCOUNT?</span>
            </Link>
        </motion.div>
    )
}

export default RegisterEmail