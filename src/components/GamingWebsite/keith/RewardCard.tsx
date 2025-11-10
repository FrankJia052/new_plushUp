import Image from "next/image";

interface Props {
  value: number,
  day: number
}

const RewardCard = ({ value, day }: Props) => {
  return(
    <div className="rewardsCard">
      <span className="rewardsCardGem"><Image src="/img/gamingwebsite/keith/gem.png" width={71.5} height={71.5} alt="gems"/></span>
      <span className="rewardsValue">x{value}</span>
      <span className="rewardsChecker">
        <span className="rewardsChecker days">Day {day}</span>
        <Image src="/img/gamingwebsite/keith/check_mark.png" width={14} height={14} alt="check mark"/>
      </span>
    </div>
  )
}

export default RewardCard;