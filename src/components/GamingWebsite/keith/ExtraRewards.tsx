import Image from "next/image";

interface Props {
  value: string,
  day: number
}

const ExtraRewards = ({value, day}: Props) => {
  return(
    <div className="extra-Rewards">
      <Image src="/img/gamingwebsite/keith/gem.png" width={90} height={90} alt="gem" />
      <span className="valueStyle">x{value}</span>
      <span className="extra-border">
        <span className="extra-border-text">
          {day} days
        </span>
      </span>
    </div>
  );
}

export default ExtraRewards;