import React, { useEffect, useState } from 'react'
import PrizeImg from "../../../public/img/dailyrewardsimages/Large-prize.jpeg"
import Check from "../../../public/img/dailyrewardsimages/Check.svg"
import Image from "next/image"
import axios from 'axios'


type Props = {
    data: Object,
    currentDate: number,
    index: number,
    userId:string,
    claimChange: any,
    clicked:boolean,
}    


type Object = {
    day: number,
    token: number,
    _id: any,
}


function DailyCard(data: Props) {
    // console.log(data)
    // const { day, token, _id } = data.data;    
 
    // const userId=data.userId;


    // const current = (data.index + 1 == data.currentDate) ? "animate" : "";
    // const greyscale = !(data.index + 1 >= data.currentDate) ? "greyscale" : "";

    // const [claimed, setClaimed] = useState(false)


    // async function claim(){
    //     try{
    //         const claimResult= await axios.post('https://wadxafb8vc.execute-api.ca-central-1.amazonaws.com/dev/v2/claclaws/user/userDailyReward/claim',{
    //             userId:userId,
    //             dailyRewardId:_id,
    //         })
    //         data.claimChange(() => setClaimed(data.clicked))
    //         // console.log(claimResult.data)

    //     }catch(err){
    //         console.log(err);
    //         alert("User Already Claimed Prize for this day")
    //     }

    // }   
    
    // useEffect(() => {
    //     setClaimed(data.clicked)

    // }, [data.clicked])


    // const check = !claimed? "arrow-img hidden " : "arrow-img"
    return (
        // <div className={`prize-card ${current} ${greyscale}`} onClick={claim}>
        //     <div className='prize-img-box'>
        //         <Image src={PrizeImg} alt='prize' className='img' />
        //     </div>
        //     <p className='prize_value'>X {token}</p>
        //     <button className='prize_btn'>
        //         Day {day}
        //         <Image src={Check} alt='arrow' className={check} />
        //     </button>
        // </div>
        <></>
    )
}

export default DailyCard