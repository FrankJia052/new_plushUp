import { ChangeEvent, Fragment, ReactElement, SyntheticEvent, useState } from "react"
import AuthLayout from "components/GamingWebsite/AuthLayout";
import { inter } from "assets/fonts/custom";
import InputField from "components/GamingWebsite/auth/InputField";
import AuthButton from "components/GamingWebsite/auth/AuthButton";
import Link from "next/link";
import axios from "axios";
import { useRouter } from 'next/router'
import { useCookies } from 'react-cookie'
import { CircularProgress } from "@mui/material";

function Login() {
  const router = useRouter()
  const [user, setUser] = useState({
    email: '',
    password: ''
  })
  const [cookies, setCookie] = useCookies(['authorization']);
  const validateEmail = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(user.email)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const submit = (e: SyntheticEvent) => {
    e.preventDefault()
    setLoading(true)
    axios.post(`${process.env.NEXT_PUBLIC_PRO_DOMAIN}/public/signIn`, {
      email: user.email,
      password: user.password
    }).then(res => {
      console.log(res)
      setMessage(res.data.msg)
      setCookie('authorization', res.data.data.authorizationToken)
      if (res.data.data.roleName === 'user') {
        router.push('/user')
      } else {
        router.push('/administrator')
      }
    }).catch(err => {
      setMessage(err.response.data.msg)
      setLoading(false)
    })
  }

  return (
    <div className="md:tw-h-full tw-flex tw-justify-center tw-items-center">
      <div className="tw-w-[629px] tw-bg-white tw-px-8 tw-py-8 tw-text-center">
        {!loading && <Fragment>
          <h1 className={`${inter.className} tw-text-black tw-text-xl tw-m-0 tw-pt-8 tw-pb-4`}>Sign In</h1>
          <form onSubmit={submit}>
            <InputField label="EMAIL" name="email" type="email" value={user.email} onChange={(e: ChangeEvent<HTMLInputElement>) => setUser({ ...user, email: e.target.value })} style={{ marginBottom: '1rem' }} autocomplete="email" />
            <InputField label="PASSWORD" name="password" type="password" value={user.password} onChange={(e: ChangeEvent<HTMLInputElement>) => setUser({ ...user, password: e.target.value })} autocomplete="current-password" />
            {message && <div className={`tw-mt-4 tw-text-[#DD00B8] tw-text-sm tw-font-bold ${inter.className}`}>{message}</div>}
            <Link href="/forgot-password" passHref><small className="tw-font-[700] tw-text-[#DD00B8]">forgot password?</small></Link>
            <AuthButton style={{ display: 'block', margin: '2rem auto 2rem auto' }} disabled={!validateEmail || !user.password}>{'->'}</AuthButton>
          </form>
          <Link style={{ color: '#60697b' }} href='/register' className={`${inter.className} tw-mb-6 tw-text-smF`}>CREATE ACCOUNT</Link>
        </Fragment>}
        {loading && <CircularProgress sx={{ color: '#c675fe' }} />}
      </div>
    </div>
  )
}

Login.getLayout = function getLayout(page: ReactElement) {
  return (
    <AuthLayout background='/img/gamingwebsite/register-bg.png'>{page}</AuthLayout>
  )
}

export default Login
