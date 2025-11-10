import { inter } from "assets/fonts/custom";
import Tab from "../common/Tab";
import GradientText from "../common/GradientText";
// import { TabList } from "types/gamingwebsite";
import { gamingGradient } from "utils/color";

export default function Section3({list}: {list: any}) {
    return (
        <div className="tw-m-auto tw-max-w-gaming tw-px-4 tw-py-4 md:tw-py-12 tw-text-center">
            <div className={`${inter.className} tw-max-w-[718px] tw-m-auto tw-mb-2 tw-uppercase tw-text-3xl md:tw-text-5xl tw-text-white tw-text-center`}>Welcome to the <br /> Top <GradientText gradientColor={gamingGradient}>Game</GradientText></div>
            <Tab list={list}/>
        </div>
    )
}