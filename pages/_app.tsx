import Head from 'next/head';
import type { AppProps } from 'next/app';
import { Fragment, ReactElement, ReactNode, useEffect } from 'react';
import ThemeProvider from 'theme/ThemeProvider';

//**TESTING FOR CSS */
import "../public/css/dailyreward.css"
//**TESTING FOR CSS END */

import '../src/assets/scss/tailwind.css'
import 'assets/scss/otp.scss'
// animate css
import 'animate.css';
// import swiper css
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/thumbs';
// video player css
import 'plyr-react/plyr.css';
// glightbox css
import 'glightbox/dist/css/glightbox.css';
// custom scrollcue css
import 'plugins/scrollcue/scrollCue.css';
// Bootstrap and custom scss
import 'assets/scss/style.scss';

import { useStore } from "../redux/store";
import { Provider } from "react-redux";
import SystemMessage from 'components/SystemMessage';
import { NextPage } from 'next';
import { CookiesProvider } from 'react-cookie';
import {Router} from 'next/router';
// @ts-ignore
import NProgress from 'nprogress';
import 'nprogress/nprogress.css'
import GoogleAnalytics from 'components/GoogleAnalytics';

export type PageWithCustomLayout<P = {}, IP = P> = NextPage<P, IP> & {
  getLayout?: (page: ReactElement) => ReactNode
}

type AppPropsWithLayout = AppProps & {
  Component: PageWithCustomLayout
}

Router.events.on('routeChangeStart', () => NProgress.start()); 
Router.events.on('routeChangeComplete', () => NProgress.done()); 
Router.events.on('routeChangeError', () => NProgress.done());

function MyApp({ Component, pageProps }: AppPropsWithLayout) {
  const getLayout = Component.getLayout ?? ((page) => page)

  const store = useStore(pageProps.initialReduxState)

  return (
    <Fragment>
      <Provider store={store}>
        <Head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <meta name="google-site-verification" content="TGNqlwQWPS6oDQ_2VLBdf8MAFt5bEifHsDhPcLOhQiU" />
          <title>Clash of the Claws</title>
        </Head>

        <CookiesProvider>
          <ThemeProvider>
            <div className="page-loader" />
            <GoogleAnalytics/>
            {getLayout(<Component {...pageProps} />)}
            <SystemMessage />
          </ThemeProvider>
        </CookiesProvider>
      </Provider>
    </Fragment>
  );
}

export default MyApp;
