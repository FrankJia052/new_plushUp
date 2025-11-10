import { inter, lato } from "assets/fonts/custom";
import GradientText from "../common/GradientText";
import Button from "../common/Button";
import Counter from "../common/Counter";
import Image from "next/image";
import { gamingGradient } from "utils/color";
import { useMediaQuery } from "@mui/material";
import WistiaPlayer from "../common/WistiaPlayer";

export default function Hero() {
    const list = [
        {
            number: 300,
            text: 'unique styles'
        },
        {
            number: 200,
            text: 'project finished'
        },
        {
            number: 500,
            text: 'happy customers'
        },
    ]

    const md = useMediaQuery('(min-width: 768px)')
    const xl = useMediaQuery('(min-width: 1280px)')

    return (
        <div className="tw-bg-black">
            {md? <WistiaPlayer videoId="720mqsuac1" wrapper="wistia-player-container-1" background/> :  <Image priority alt="bg" src={'/img/gamingwebsite/about-hero-mobile.png'} width={1340} height={1774} style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'cover' }} />}
            {/* <Image priority alt="bg" src={md ? '/img/gamingwebsite/hero.png' : '/img/gamingwebsite/about-hero-mobile.png'} width={md ? 2578 : 1340} height={md ? 1584 : 1774} style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'cover' }} /> */}
            <div className="tw-relative tw-m-auto tw-max-w-gaming tw-w-full tw-px-4 tw-pt-28 tw-pb-16 tw-z-10">
                <h1 className={`${inter.className} tw-uppercase tw-text-3xl md:tw-text-6xl tw-text-white tw-mb-6`}>LET YOUR <br /> MIND <GradientText gradientColor={gamingGradient}>EXPLORE</GradientText> <br /> NEW WORLD</h1>
                <div className={`${lato.className} md:tw-hidden lg:tw-block tw-text-sm tw-text-white tw-max-w-[600px] tw-w-full tw-leading-loose tw-mb-4`}>Clash of The Claws is a virtual reality game that has been designed to bring the classic claw machine experience into the digital realm. The game is incredibly immersive and allows gamers to pick up and move virtual objects with the use of motion controllers.</div>
                <div className="tw-hidden xl:tw-flex tw-mb-4  tw-gap-4 tw-flex-col md:tw-flex-row">
                    <Button>Download</Button>
                    <Button>Play Now</Button>
                </div>
                {xl && <div className="tw-flex tw-gap-8 tw-text-white">
                    {list.map(i => (
                        <div className="tw-inline-block tw-text-center" key={i.text}>
                            <div className={`tw-font-bold ${inter.className} tw-text-2xl tw-mb-2`}><Counter from={0} to={i.number} duration={6} />+</div>
                            <div className={`${lato.className} tw-capitalize`}>{i.text}</div>
                        </div>
                    ))}
                </div>}
            </div>
        </div>
    )
}