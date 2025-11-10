import { inter } from 'assets/fonts/custom'
import { motion } from 'framer-motion'
import InputField from './InputField'
import { RegisterData } from 'types/gamingwebsite'
import { ChangeEvent, Dispatch, SetStateAction, SyntheticEvent, useState } from 'react'
import AuthButton from './AuthButton'
import Link from 'next/link'
import { CircularProgress } from '@mui/material'
import axios from 'axios'
import { useRouter } from 'next/router'
import { useCookies } from 'react-cookie'

type Props = {
    data: RegisterData
    setData: Dispatch<SetStateAction<RegisterData>>
}

const RegisterConfirm = ({ data, setData }: Props) => {
    const router = useRouter()
    const { birthdate, ...remaining } = data
    const validate = [Object.values(remaining), Object.values(birthdate)].flat().every(i => i !== '') && data.password === data.confirmPassword
    const [isLoading, setLoading] = useState(false)
    const [message, setMessage] = useState('')
    const [cookies, setCookie] = useCookies(['authorization']);

    const formSubmit = (e: SyntheticEvent) => {
        e.preventDefault()
        setLoading(true)

        const birthdate = `${data.birthdate.y}-${data.birthdate.m.length === 1 ? `0${data.birthdate.m}` : data.birthdate.m}-${data.birthdate.d.length === 1 ? `0${data.birthdate.d}` : data.birthdate.d}`

        axios.post(`${process.env.NEXT_PUBLIC_PRO_DOMAIN}/public/signUp`, {
            userName: data.username,
            password: data.password,
            email: data.email,
            birth: birthdate,
            otp: data.otp
        }).then(res => {
            axios.post(`${process.env.NEXT_PUBLIC_PRO_DOMAIN}/public/signIn`, {
                email: res.data.data.email,
                password: data.password
            }).then(res => {
                setLoading(false)
                setCookie('authorization', res.data.data.authorizationToken)
                if (res.data.data.roleName === 'user') {
                    router.push('/')
                }else{
                    router.push('/admin/prizes')
                }
            })
        }).catch(err => {
            setMessage(err.response.data.msg)
            setLoading(false)
        })
    }

    return (
        <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 1 }}>
            {
                !isLoading && (
                    <>
                        {message && <div className={`tw-text-[#DD00B8] tw-text-sm tw-font-bold ${inter.className}`}>{message}</div>}
                        <h1 className={`${inter.className} tw-text-black tw-text-xl tw-my-8`}>We'll need some information first</h1>
                        <form onSubmit={formSubmit}>
                            <InputField
                                type="email"
                                value={data.email}
                                label="EMAIL"
                                onChange={(e: ChangeEvent<HTMLInputElement>) => setData({ ...data, email: e.target.value })} name='email' />
                            <div className='tw-my-8'>
                                <div className={`${inter.className} tw-text-[#7a7a7a] tw-text-xs`}>YOU CAN ALSO CREATE AN ACCOUNT WITH</div>
                                <div className='tw-flex tw-gap-4 [&>*]:tw-flex-1 [&>*]:tw-bg-gray-200 tw-mt-4'>
                                    <div>1</div>
                                    <div>2</div>
                                    <div>3</div>
                                    <div>4</div>
                                </div>
                            </div>
                            <div className={`${inter.className} tw-text-left tw-mb-4`}>
                                <div>BIRTHDATE</div>
                                <div className='[&>span]:tw-text-black'><span>{data.birthdate.d ? data.birthdate.d : 'DD'}</span> | <span>{data.birthdate.m ? data.birthdate.m : 'MM'}</span> | <span>{data.birthdate.y ? data.birthdate.y : 'YYYY'}</span></div>
                            </div>
                            <InputField type="text" label="USERNAME" value={data.username} name="username" onChange={(e: ChangeEvent<HTMLInputElement>) => setData({ ...data, username: e.target.value })} style={{ marginBottom: '1rem' }} />
                            <InputField type={'password'} label="PASSWORD" value={data.password} name="password" onChange={(e: ChangeEvent<HTMLInputElement>) => setData({ ...data, password: e.target.value })} style={{ marginBottom: '1rem' }} />
                            <InputField type={'password'} label="CONFIRM PASSWORD" value={data.confirmPassword} name="confirm-password" onChange={(e: ChangeEvent<HTMLInputElement>) => setData({ ...data, confirmPassword: e.target.value })} style={{ marginBottom: '1rem' }} />
                            <AuthButton style={{ display: 'block', margin: '2rem auto' }} disabled={!validate}>{'->'}</AuthButton>
                        </form>
                        <Link href='/login'>
                            <span className={`${inter.className} tw-text-black`}>ALREADY HAVE AN ACCOUNT?</span>
                        </Link>
                    </>
                )
            }
            {
                isLoading && <CircularProgress sx={{ color: '#c675fe' }} />
            }
        </motion.div>
    )
}

export default RegisterConfirm