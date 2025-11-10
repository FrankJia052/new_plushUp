import { useState } from "react";
import { FieldValues, useForm } from 'react-hook-form';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import VisibilityIcon from '@mui/icons-material/Visibility';
import axios from "axios";
import { useRouter } from "next/router";
import ExpiredLink from "./ExpiredLink";
import Image from "next/image";

interface Props {
  email: string | null,
  token: string | null
}

const ResetPassword = ({ email, token }: Props) => {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [error, setError] = useState({ status: false, msg: "" });
  const [revealPass, isRevealPass] = useState(false);
  const [loading, isLoading] = useState(false);
  const [expired, isExpired] = useState(false);

  const handler = async (data: FieldValues) => {
    const { password, password2 } = data;
    // console.log("CLICKED!!")
    if (password != password2) {
      setError({ status: true, msg: "Passwords do not match" });
    } else {
      try {
        isLoading(true);
        const res = await axios.post('https://wadxafb8vc.execute-api.ca-central-1.amazonaws.com/dev/v2/claclaws/public/forgot/password/change', {
          password, password2, email, token
        });
        if (res.data.status) {
          isLoading(false);
          router.push("/login");
        }
      } catch (err: any) {
        isLoading(false);
        //console.log(err.response.status)
        if (err.response.status == 401) {
          isExpired(true);
        } else {
          router.push('/404');
        }
      }
    }

    //console.log(res)
  }

  const revealPassword = () => {
    isRevealPass(true);
  }

  const hidePassword = () => {
    isRevealPass(false);
  }

  if (expired) {
    return (
      <ExpiredLink errorMsg="This link has expired"  email={email}/>
    )
  }

  return (
    <div>
      <div className='tw-h-screen tw-flex tw-flex-col tw-overflow-auto tw-p-4 md:tw-px-12 md:tw-py-8 tw-justify-center tw-items-center tw-wrap tw-text-center'>
        <Image priority src="/img/gamingwebsite/keith/background_bg.png" width={1920} height={1080} alt='clash-of-claws-background' style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: '-10', userSelect: 'none' }} />
        <div className="tw-border-[2px] tw-border-[#DDFCFF] tw-p-3 tw-rounded-[10px] tw-shadow-[0px_0px_5px_10px] tw-shadow-[#DDFCFF] tw-bg-[#2D1E6B]">
          <h1 className='tw-font-[700] tw-text-white tw-m-0 tw-py-8'>Changing Password for <span className="tw-text-[#ff5de4]">{email}</span></h1>
          <form onSubmit={handleSubmit(handler)}>
            <div className="tw-flex tw-flex-col">
              <label className='tw-text-white'>
                <div className="tw-flex tw-justify-between tw-box-border">
                  <span>New Password</span>
                  {
                    !revealPass ? (<span onClick={revealPassword} className="tw-relative tw-cursor-pointer tw-text-white"><VisibilityOffIcon style={{ color: 'white', width: '15px', height: '14px' }} /> <span className="tw-text-[14px]"> Show</span></span>) :
                      (<span onClick={hidePassword} className="tw-cursor-pointer tw-text-white"><VisibilityIcon style={{ color: 'white', width: '15px', height: '14px' }} /> <span className="tw-text-[14px]"> Hide</span></span>)
                  }
                </div>
              </label>
              <input {...register('password', { required: true, pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[#$@!%&*?_])[A-Za-z\d#$@!%&*?_]{8,30}$/ })} className="tw-p-4 tw-rounded tw-border-2 tw-border-[#FF5DFF] tw-outline-[#FF5DFF] tw-box-border tw-text-black" type={revealPass ? "text" : "password"}
              />
            </div>
            {errors.password && errors.password.type === "required" && <><span className="tw-text-[#ff0000]">*Please enter your new password</span></>}
            {errors.password && errors.password.type === "pattern" && <><span className="tw-text-[#ff0000] tw-w-full tw-max-w-[610px] tw-block">Your password should cointain at least 1 uppercase, lowercase, special character, and number, and must be 8 characters long</span></>}
            <br /><br />
            <label className='tw-text-white'>
              Confirm New Password
            </label><br />
            <input {...register('password2', { required: true })} className="tw-p-4 tw-rounded tw-border-2 tw-border-[#FF5DFF] tw-outline-[#FF5DFF] tw-w-[100%] tw-h-full tw-box-border tw-text-black" type={revealPass ? "text" : "password"} />
            {errors.password2 && <><br /><span className="tw-text-[#ff0000]">*Please confirm your new password</span></>}
            {error.status && <><br /><span className="tw-text-[#ff0000]">ERROR: Passwords do not match</span></>}
            <br /><br />
            <div className="tw-flex tw-justify-center tw-items-center tw-text-center tw-gap-3">
              <button className="tw-text-white tw-border-[#FF5DFF] tw-border-2 tw-rounded tw-p-2 tw-flex tw-gap-3 tw-px-5" disabled={ loading }>
                {
                  loading &&
                  <svg className="tw-animate-spin tw-h-5 tw-w-5 tw-text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" style={{ color: 'green' }}>
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                }
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ResetPassword;