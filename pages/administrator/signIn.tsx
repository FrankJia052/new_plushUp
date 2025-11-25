import { inter } from "assets/fonts/custom";
import axios from "axios";
import AuthButton from "components/GamingWebsite/auth/AuthButton";
import InputField from "components/GamingWebsite/auth/InputField";
import { NextPage } from "next";
import Link from "next/link";
import { ChangeEvent, Fragment, SyntheticEvent, useState } from "react";




const SignIn: NextPage = () => {


    const submit = (e: SyntheticEvent) => {
        e.preventDefault()
       
        axios.post(`https://tcm-postgres.onrender.com/auth/login`, {
          email: user.email,
          password: user.password
        }).then(res => {
          console.log(res)
          alert(`success`)
     
        }).catch(err => {
     
        })
      }
    

    const [user, setUser] = useState({
        email: '',
        password: ''
      })
    return (

        <div className="md:tw-h-full tw-flex tw-justify-center tw-items-center">
        <div className="tw-w-[629px] tw-bg-white tw-px-8 tw-py-8 tw-text-center">
          {<Fragment>
            <h1 className={`${inter.className} tw-text-black tw-text-xl tw-m-0 tw-pt-8 tw-pb-4`}>Sign In</h1>
            <form onSubmit={submit}>
              <InputField label="EMAIL" name="email" type="email" value={user.email} onChange={(e: ChangeEvent<HTMLInputElement>) => setUser({ ...user, email: e.target.value })} style={{ marginBottom: '1rem' }} autocomplete="email" />
              <InputField label="PASSWORD" name="password" type="text" value={user.password} onChange={(e: ChangeEvent<HTMLInputElement>) => setUser({ ...user, password: e.target.value })} autocomplete="current-password" />
              {<div className={`tw-mt-4 tw-text-[#DD00B8] tw-text-sm tw-font-bold ${inter.className}`}></div>}
              <Link href="/forgot-password" passHref><small className="tw-font-[700] tw-text-[#DD00B8]">forgot password?</small></Link>
              <AuthButton style={{ display: 'block', margin: '2rem auto 2rem auto' }} >{'->'}</AuthButton>
            </form>
          </Fragment>}
        </div>
      </div>
    )






}

export default SignIn