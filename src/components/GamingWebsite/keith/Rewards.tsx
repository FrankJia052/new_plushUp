import RewardsCard from "./RewardCard";
import { useState } from "react";
import Image from "next/image";

const Rewards = () => {
  const [len, setLen] = useState(14);
  const [expanded, setExpanded] = useState(false);

  const imgStyle = {
    transform: expanded ? 'scaleY(-1)' : 'none'
  }
  const expand = () => {
    if(!expanded) {
      setLen(30);
      setExpanded(true);
    } else {
      setLen(14);
      setExpanded(false);
    }
  }
  return (
    <>
      <div className="rewardsContainer">
        <div className="rewardsHolder">
          {
            Array.from({ length: len }).map((_, i) => {
              return (
                <RewardsCard day={i} value={i} key={i} />
              )
            })
          }
        </div>
      </div>
      <button onClick={expand}><Image src="/img/gamingwebsite/keith/expand.png" width={40} height={40} alt="expand" className="bottomExpand" style={imgStyle}/></button>
    </>
  )
}

export default Rewards;