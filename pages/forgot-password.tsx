import Layout from "components/GamingWebsite/Layout";
import { ReactElement } from "react";
import { useForm } from 'react-hook-form';
import MarkEmailUnreadIcon from '@mui/icons-material/MarkEmailUnread';
import SendIcon from '@mui/icons-material/Send';
import { useState, useEffect } from "react";
import axios from "axios";
import { CircularProgress } from "@mui/material";
import Head from "next/head";

const ForgotPassword = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [success, isSuccess] = useState(false);
  const [show, isShow] = useState(false);
  const [loading, isLoading] = useState(false);
  const [error, setError] = useState({ status: false, msg: "" });
  const [seconds, setSeconds] = useState(0);
  const [email, setEmail] = useState("");

  const submit = async (data: any) => {
    setError({ status: false, msg: "" });
    isLoading(true);
    try {
      await axios.get(`https://wadxafb8vc.execute-api.ca-central-1.amazonaws.com/dev/v2/claclaws/public/forgot/${data.email}`);
      setEmail(data.email);
      isLoading(false);
      isSuccess(true);
      setSeconds(60);
    } catch (err: any) {
      isLoading(false);
      setError({ status: true, msg: err.response.data.error });
    }
  }

  const handleTransition = (e: any) => {
    isShow(true);
  }

  useEffect(() => {
    if (seconds == 0) {
      return;
    }
    const interval = setInterval(() => {
      setSeconds(seconds - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [seconds])

  return (
    <div className="tw-bg-[#2D1E6B]">
      <Head>
        <title>Forgot Password</title>
      </Head>
      <div className="tw-aspect-[1340/1774] md:tw-aspect-[1443/535] tw-p-4 tw-flex tw-justify-center tw-items-center tw-text-center tw-text-white tw-mb-0 tw-flex-col tw-gap-3">
        {
          (!show) ?
            (
              <div className={success ? "tw-transition-transform tw-duration-700 tw-origin-[100%_50%] tw-translate-x-[1100px]" : ""} onTransitionEnd={handleTransition}>
                <h1 className="tw-text-white">Please Enter Your Email</h1>
                <form onSubmit={handleSubmit(submit)} className="tw-p-[10px] tw-max-w-[600px] tw-w-[100%]">
                  <div className="tw-flex tw-gap-[10px]">
                    <input className="tw-rounded tw-text-black tw-w-[100%] tw-border-[#FF60FF]  tw-outline-[#FF60FF] tw-border-[2px] tw-h-10 tw-p-[10px]" type="email" {...register('email', { required: true, pattern: /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/ })} />
                    <button disabled={ loading }>
                      <SendIcon />
                    </button>
                  </div>
                  {errors.email && errors.email.type == "required" && <span className="tw-text-[#FF474C]">*Please enter your email</span>}
                  {errors.email && errors.email.type == "pattern" && <span className="tw-text-[#FF474C]">*Please enter a valid email</span>}
                  {error.status && <span className="tw-text-[#FF474C]">{error.msg}</span>}
                  <div className="tw-flex tw-justify-center tw-items-center tw-gap-[10px] tw-mt-[5px]" style={{ visibility: loading ? 'visible' : 'hidden' }}>
                    <CircularProgress style={{ color: '#FF6CFF', width: '20px', height: '20px' }} />
                    <p className="tw-m-0">Please wait...</p>
                  </div>
                </form>
              </div>
            ) :
            (
              <div>
                <MarkEmailUnreadIcon className="tw-w-[100px] tw-h-[100px]" style={{ color: '#FF6CFF' }} />
                <h1 className="tw-text-white">Please check your inbox, It may take a while</h1>
                {seconds != 0 && <p>{seconds}</p>}
                {seconds == 0 && <small>Didn't get the email? <span className="tw-text-[#FF60FF] tw-cursor-pointer" onClick={() => submit({ email })}>resend</span></small>}
                <div className="tw-flex tw-justify-center tw-items-center tw-gap-[10px] tw-mt-[5px]" style={{ visibility: loading ? 'visible' : 'hidden' }}>
                  <CircularProgress style={{ color: '#FF6CFF', width: '20px', height: '20px' }} />
                  <p className="tw-m-0">Please wait...</p>
                </div>
              </div>
            )
        }
      </div>
    </div>
  );
}

ForgotPassword.getLayout = function getLayout(page: ReactElement) {
  return (
    <Layout>
      {page}
    </Layout>
  )
}
export default ForgotPassword;