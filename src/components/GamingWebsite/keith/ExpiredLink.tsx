import { useRouter } from "next/router";
import axios from "axios";
import { useState, useEffect } from "react";
import WarningIcon from '@mui/icons-material/Warning';
import Footer from "../Footer";

interface Props {
  errorMsg: string | null
  email: string | null
}

const ExpiredLink = ({ errorMsg, email }: Props) => {
  const [status, setStatus] = useState(false);
  const [loading, isLoading] = useState(false);
  const [seconds, setSeconds] = useState(-1);

  const handleResend = async () => {
    isLoading(true);
    setStatus(false);

// 

    axios.get(`https://wadxafb8vc.execute-api.ca-central-1.amazonaws.com/dev/v2/claclaws/public/forgot/${email}`).then(() => {
      isLoading(false);
      setStatus(true);
      setSeconds(60);
    }).catch(err => {
      isLoading(false);
      setStatus(false);
    });

  }

  useEffect(() => {
    console.log(seconds);
    if (seconds == 0) {
      return;
    }
    const interval = setInterval(() => {
      setSeconds(seconds - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [seconds]);

  return (
    <>
      <div className='tw-bg-[#2D1E6B]'>
        <div className='tw-aspect-[1340/1774] md:tw-aspect-[1443/535] tw-p-4 tw-flex tw-justify-center tw-items-center tw-text-center tw-text-white tw-mb-0 tw-flex-col tw-gap-3'>
          <WarningIcon style={{ color: '#FF6AFF', width: '90px', height: '90px' }} />
          <h1 className="tw-text-white">{errorMsg}</h1>
          <h2 className="tw-text-white tw-border-2 tw-border-[#FF6AFF] tw-rounded tw-p-2">Send a new <button onClick={handleResend} className={(loading || seconds  > 0) ? "tw-text-gray-600" : "tw-text-[#FF6AFF]"} disabled={!!loading || seconds > 0}>Link</button></h2>
          {loading &&
            <div className="tw-flex tw-gap-3">
              <svg className="tw-animate-spin tw-h-5 tw-w-5 tw-text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" style={{ color: '#FF6AFF' }}>
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <p>Sending</p>
            </div>
          }
          {status && <h3 className="tw-text-[#FF6AFF]">Hooray! A new Link has been sent to your email. Please check your inbox or spam. It may take a while depending on your connection speed</h3>}
        </div>
      </div>
      <Footer />
    </>
  )
}

export default ExpiredLink;