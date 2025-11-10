import { ChangeEvent, ReactElement, useState } from 'react'
import AuthLayout from 'components/GamingWebsite/AuthLayout'
import { inter } from 'assets/fonts/custom'
import dynamic from 'next/dynamic'
import axios from 'axios'
import { RegisterData } from 'types/gamingwebsite'

const RegisterUsername = dynamic(() => import('components/GamingWebsite/auth/RegisterUsername'), {
  loading: () => <p>Loading username...</p>
})

const RegisterEmail = dynamic(() => import('components/GamingWebsite/auth/RegisterEmail'), {
  loading: () => <p>Loading email...</p>
})

const RegisterOtp = dynamic(() => import('components/GamingWebsite/auth/RegisterOtp'), {
  loading: () => <p>Loading otp...</p>
})

const RegisterBirthdate = dynamic(() => import('components/GamingWebsite/auth/RegisterBirthdate'), {
  loading: () => <p>Loading birthdate...</p>
})

const RegisterPassword = dynamic(() => import('components/GamingWebsite/auth/RegisterPassword'), {
  loading: () => <p>Loading password...</p>
})

const RegisterConfirm = dynamic(() => import('components/GamingWebsite/auth/RegisterConfirm'), {
  loading: () => <p>Loading confirmation...</p>
})

const Register = () => {
  const [formData, setFormData] = useState<RegisterData>({
    username: '',
    email: '',
    otp: '',
    birthdate: {
      d: '',
      m: '',
      y: ''
    },
    password: '',
    confirmPassword: ''
  })
  const [step, setStep] = useState(0)

  const toOtp = () => {
    axios.post(`${process.env.NEXT_PUBLIC_PRO_DOMAIN}/public/sendOtp`, { email: formData.email }).then(res => setFormData({ ...formData, otp: res.data.data.otp }))
    setStep(prev => prev + 1)
  }

  const steps = [
    <RegisterUsername key='username' username={formData.username} inputChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, username: e.target.value })} next={() => setStep(prev => prev + 1)} />,
    <RegisterEmail key='email' email={formData.email} inputChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, email: e.target.value })} next={toOtp} />,
    <RegisterOtp key='otp' otp={formData.otp} email={formData.email} setOtp={setFormData} next={() => setStep(prev => prev + 1)} />,
    <RegisterBirthdate key='birthday' birthdate={formData.birthdate} setBirthdate={setFormData} next={() => setStep(prev => prev + 1)} />,
    <RegisterPassword key='password' password={formData.password} confirmPassword={formData.confirmPassword} confirmPasswordChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, confirmPassword: e.target.value })} inputChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, password: e.target.value })} next={() => setStep(prev => prev + 1)} />,
    <RegisterConfirm key={'confirm'} data={formData} setData={setFormData} />
  ]

  return (
    <div className='tw-h-full tw-flex tw-justify-between tw-items-center md:tw-items-end tw-flex-col md:tw-flex-row tw-gap-4'>
      <h1 className={`${inter.className} tw-text-white tw-text-center md:tw-text-left tw-text-3xl md:tw-text-6xl/tight tw-m-0`}>CREATE AN <br /> ACCOUNT</h1>
      <div className='tw-h-full tw-w-full md:tw-w-[unset] tw-flex tw-flex-col tw-justify-start md:tw-justify-center'>
        <div className='tw-flex tw-justify-center md:tw-justify-end tw-gap-2 tw-mb-2'>
          {steps.map((i, idx) => (<div key={idx} onClick={() => setStep(prev => prev > idx ? idx : prev)} className={`tw-cursor-pointer tw-h-1 tw-w-4 tw-bg-[#C675FE] ${idx !== step && 'tw-bg-opacity-30'}`} />))}
          {/* <button onClick={() => setStep(prev => prev + 1)}>next</button>
          <div>{step}</div>
          <button onClick={() => setStep(prev => prev - 1)}>prev</button> */}
        </div>
        <div className="tw-w-full md:tw-w-[582px] tw-max-w-full tw-overflow-auto tw-bg-white tw-p-4 md:tw-px-12 md:tw-py-8 tw-text-center">
          {steps.map((i, idx) => idx === step && i)}
        </div>
      </div>
    </div>
  )
}

Register.getLayout = function getLayout(page: ReactElement) {
  return (
    <AuthLayout background='/img/gamingwebsite/register-bg.png'>{page}</AuthLayout>
  )
}

export default Register