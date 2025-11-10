import DailyCheckHeader from "components/GamingWebsite/keith/DailyCheckHeader";
import { ReactElement } from "react";
import Layout from "components/GamingWebsite/Layout";
import TopRectangle from "components/GamingWebsite/keith/TopRectangle";
import BottomRectangle from "components/GamingWebsite/keith/BottomRectangle";

const homeStyle = {
  // flexShrink: 0,
  height: '100%',
  background: 'linear-gradient(143deg, #2606A6 -0.6%, #9A0AB1 32.2%, #FF003D 90.38%)',
  'text-align': 'center',
  //margin: 'auto'
}

const Rewards = () => {
  return (
    <>
      <div className="testHome" style={homeStyle}>
        <DailyCheckHeader />
        <TopRectangle />
        <BottomRectangle days={4} />
      </div>
    </>
  )
}

Rewards.getLayout = function getLayout(page: ReactElement) {
  return(
    <Layout>
      {page}
    </Layout>
  )
}
export default Rewards;