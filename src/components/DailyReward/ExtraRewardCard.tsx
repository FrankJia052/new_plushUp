import Image from "next/image"

import extra_prize from "../../../public/img/dailyrewardsimages/Large-prize.jpeg"
import Arrow from "../../../public/img/dailyrewardsimages/Arrow.svg"

type extraRewardProps={
  last:number
  element:{
    daysForRewards:Number,
    id:Number,
    token:Number,
  }
}

function extra_reward_card({last,element}:extraRewardProps) {
    const {daysForRewards,id,token}=element;
    
  const lastcheck=last===2?'box_arrow hidden':'box_arrow';
  return (
    <div className="main_extra_reward_box ">
      <div className="extra_reward_card">
        <Image src={extra_prize} alt="ExtraReward_img" />
        <p>x{token.toString()}</p>
        <button className="btn">{daysForRewards.toString()} Days</button>
      </div>
      <div className={lastcheck}>
      <Image src={Arrow} alt="Arrow_img" />
      </div>
    </div>
  )
}

export default extra_reward_card