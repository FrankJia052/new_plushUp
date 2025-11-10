import Layout from 'components/GamingWebsite/Layout';
import { ReactElement, useState, useEffect } from 'react';
import axios from 'axios';
import ResetPassword from 'components/GamingWebsite/keith/ResetPassword';
import ExpiredLink from 'components/GamingWebsite/keith/ExpiredLink';
import { GetServerSideProps } from 'next';
import Head from 'next/head';
import Header from 'components/GamingWebsite/Header';

interface Props {
  email: string,
  token: string
}

const Reset = ({ email, token }: Props) => {
  const [valid, isValid] = useState(false);
  const [error, setError] = useState({ status: false, msg: "" });

  const validateToken = async (email: string | null, token: string | null) => {
    try {
      const data = await axios.post(`https://wadxafb8vc.execute-api.ca-central-1.amazonaws.com/dev/v2/claclaws/public/forgot/token/validate?email=${email}&token=${token}`);
      isValid(true);
    } catch (err: any) {
      setError({ status: true, msg: err.response.data.error })
    }
  }

  useEffect(() => {
    if (email || token)
      validateToken(email, token);
  }, [email, token]);

  return (
    <>
      <Head>
        <title>Forgot Password</title>
        <meta name="description" content="Forgot Password" />
      </Head>
      {
        (error.status) ?
          (<ExpiredLink errorMsg={error.msg} email={email} />) :
          (
            valid && <ResetPassword email={email} token={token} />
          )
      }
    </>
  )
}

Reset.getLayout = function getLayout(page: ReactElement) {
  return (
    <>
      <Header />
      {page}
    </>
  )
}


export const getServerSideProps: GetServerSideProps = async (context) => {
  const { email, token } = context.query;

  if (!email || !token) {
    return {
      notFound: true
    }
  }

  try {
    await axios.post(`https://wadxafb8vc.execute-api.ca-central-1.amazonaws.com/dev/v2/claclaws/public/forgot/token/validate?email=${email}&token=${token}`);
  } catch (err: any) {
    if (err.response.status == 404) {
      return {
        notFound: true
      }
    }
  }

  return {
    props: { email, token }
  }
}

export default Reset;

