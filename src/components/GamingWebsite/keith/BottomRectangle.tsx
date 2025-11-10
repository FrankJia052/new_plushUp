import Rewards from "./Rewards";

interface Props {
  days: number
}
const BottomRectangle = ({ days }: Props) => {
  return(
    <div className="bottomContainer">
      <div className="bottomTopContainer">
        <div className="bottomLeftText">
          <span className="checkedIn">Checked in <span className="checkedIn number">{days}</span> day(s) this month</span>
          <span className="dailyReset">&bull; Daily check-ins reset based on the EST-4 timezone</span>
        </div>
        <div className="bottomRightText">
          <span className="missedCheckIn">Missed check-in for <span className="missedCheckIn count">1</span> day(s)</span>
        </div>
      </div>
      {/* Block of reward cards */}
      <Rewards />
    </div>
  )
}

export default BottomRectangle;