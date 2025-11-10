import { inter } from "assets/fonts/custom"
import AuthButton from "./AuthButton"
import InputField from "./InputField"
import { ChangeEvent } from "react"
import { motion } from 'framer-motion'

type Props = {
    username: string
    inputChange: (e: ChangeEvent<HTMLInputElement>) => void
    next: () => void
}

const RegisterUsername = ({ username, inputChange, next }: Props) => {
    return (
        <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 1 }}>
            <h1 className={`${inter.className} tw-text-black tw-text-xl tw-m-0 tw-pt-8 tw-pb-4`}>Choose a username</h1>
            <div className={`${inter.className} tw-mb-6 tw-text-smF`}>Used to sign in to all of our games.</div>
            <InputField type="text" label="USERNAME" value={username} name="username" onChange={inputChange} />
            <AuthButton style={{ display: 'block', margin: '4rem auto 2rem auto' }} disabled={!username.length} clickMethod={next}>{'->'}</AuthButton>
        </motion.div>
    )
}

export default RegisterUsername