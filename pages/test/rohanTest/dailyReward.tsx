import ExtraRewardCard from "../../../src/components/DailyReward/ExtraRewardCard"
import DailyCard from "./dailyCard"
import Image from "next/image"
import Trophy from "../../../public/img/dailyrewardsimages/Trophy.svg"
import Arrow from "../../../public/img/dailyrewardsimages/SliderArrow.svg"
import Gold from "../../../public/img/dailyrewardsimages/Gold.svg"
import axios from "axios"
import { ReactElement, useEffect, useState } from "react"
import Layout from "components/GamingWebsite/Layout"

const DailyReward = () => {

    //** We get the userId from the cookie */
    const userId = "64f8a4c72a6311ea3b23b5ef";

    const [extraRewards, setExtraRewards] = useState([]);
    const [dailyRewards, setDailyRewards] = useState([]);
    const [currentDate, setCurrentDate] = useState(new Date().getDate());
    const [rewardClaimedBefore, setRewardClaimedBefore] = useState([]);

    useEffect(() => {
        fetchExtraRewardsData();
        fetchDailyRewards();
        alreadyClaimed();
    }, [])


    const claimChange = (setClaim: any) => {
        setClaim()
        console.log("clicked")
        alreadyClaimed();
    }

    async function fetchExtraRewardsData() {
        const axiosResponse = await axios.get("https://wadxafb8vc.execute-api.ca-central-1.amazonaws.com/dev/v2/claclaws/public/extraReward/list");
        const extraRewardsData = axiosResponse.data.data;
        setExtraRewards(extraRewardsData);
    }

    async function alreadyClaimed() {
        const axiosData = await axios.get(`https://wadxafb8vc.execute-api.ca-central-1.amazonaws.com/dev/v2/claclaws/user/userDailyReward/64f8a4c72a6311ea3b23b5ef`)
        const claimedArray = axiosData.data.data
        // console.log(claimedArray);
        setRewardClaimedBefore(claimedArray);
    }

    async function fetchDailyRewards() {
        const axiosResponse = await axios.get("https://wadxafb8vc.execute-api.ca-central-1.amazonaws.com/dev/v2/claclaws/public/dailyReward/list");
        const dailyRewardData = axiosResponse.data.data;
        // console.log(dailyRewardData);
        setDailyRewards(dailyRewardData);
    }

    function changeSlider() {
        let arrow = document.querySelector('.arrow');
        arrow?.classList.toggle('slider_arrow');
        let slider2 = document.querySelector<HTMLElement>('.slider2');
        if (slider2?.style.maxHeight) {
            slider2!.style.maxHeight = '';
        } else {
            slider2!.style.maxHeight = slider2?.scrollHeight + "px";
        }

    }

    const clickedArray = rewardClaimedBefore.map((item: any) => {
        return item.dailyRewardId._id
    })

    console.log("day check ===> ", clickedArray)


    return (
        <div className="dailyReward_Page">
            {/* Header */}
            <div className="header tw-mt-9">
                <h1 className="header-title">Daily Check-in </h1>
                <Image src={Gold} alt="arrow-right" className="img" />
            </div>

            {/* Reward box  */}
            <div className="reward_box">

                {/* Extra Reward Banner */}
                <div className="extra_reward_banner">
                    <div className="extra_reward_left">
                        <div className="img-box">
                            <Image src={Trophy} alt="Trophy" className="img" />
                        </div>
                        <div className="extra_reward_title">
                            <div className="title_box">
                                <p>Recieved for </p>
                                <p> accumulated check in!</p>
                            </div>
                        </div>
                    </div>
                    <div className="extra_reward_right ">
                        {
                            extraRewards.map((value, index) => {
                                if (index < 3)
                                    return <ExtraRewardCard key={index} last={index} element={value} />
                            })

                        }
                    </div>
                </div>

                {/* Extra Reward Cards */}
                <div className="daily-reward-block">
                    <div className="daily_reward_box">
                        {/* Extra Reward Title */}
                        <div className="daily_reward_header">
                            <div className="daily_reward_title">
                                <p>Checked in <span className="highlight">3</span> day(s) this month</p>
                                <li>Daily check-ins reset based on the EST-4 timezone</li>
                                {/* <ul className="list">
                                    <li>Daily check-ins reset based on the EST-4 timezone</li>
                                </ul> */}
                            </div>
                            <div className="daily_reward_status">
                                <p>Missed check-in for <span>1</span> day (s)</p>
                            </div>
                        </div>
                        {/* Daily Card */}
                        <div id="slider1" className="daily_card_box">

                            {
                                dailyRewards.map((el:any, index) => {
                                    let clicked=false;
                                    clicked=clickedArray.includes(el._id);
                                    if (index <= 13)
                                    return <DailyCard userId={userId} key={index} index={index} data={el} currentDate={currentDate} claimChange={claimChange} clicked={clicked}/>
                                })
                            }
                        </div>
                        <div id="slider2" className="daily_card_box slider2">

                            {
                                 dailyRewards.map((el:any, index) => {
                                    let clicked=false;
                                    clicked=clickedArray.includes(el._id);
                                    if (index > 13)
                                    return <DailyCard userId={userId} key={index} index={index} data={el} currentDate={currentDate} claimChange={claimChange} clicked={clicked}/>
                                })
                            }
                        </div>


                        <div className="daily_reward_slider">
                            <Image src={Arrow} alt='slider_arrow_icon' onClick={changeSlider} className="arrow" />
                        </div>

                    </div>
                </div>

            </div>

        </div>
    )

}

DailyReward.getLayout = function getLayout(page: ReactElement) {
    return (
        <Layout>
            <DailyReward />
        </Layout>
    )
}
export default DailyReward