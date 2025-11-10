import Image from "next/image";
import GradientText from "../common/GradientText";
import { inter, lato } from "assets/fonts/custom";
import Button from "../common/Button";
import { gamingGradient } from "utils/color";

export default function Section2() {
    return (
        <div className="tw-px-4 tw-pt-4 tw-pb-12 tw-m-auto tw-max-w-gaming">
            <div className="tw-flex tw-flex-col-reverse md:tw-flex-row tw-border tw-rounded-xl tw-border-white tw-border-opacity-20 tw-text-white tw-backdrop-blur-xl tw-bg-white tw-bg-opacity-10">
                <div className="tw-flex-1 tw-relative">
                    <div className="md:tw-absolute md:tw-bottom-0 md:tw-left-0">
                        <Image src="/img/gamingwebsite/vr1.png" alt="vr" width={725} height={639} />
                    </div>
                </div>
                <div className="tw-flex-1 tw-px-4 tw-pt-8 md:tw-pt-12 tw-pb-0 md:tw-pb-12">
                    <div className={`${inter.className} tw-uppercase tw-text-2xl md:tw-text-4xl tw-mb-4`}>Discover the <br /> <GradientText gradientColor={gamingGradient}>Virtual</GradientText> Reality <br /> Gaming </div>
                    {/* <div className={`${lato.className} md:tw-max-w-[463px] tw-text-sm tw-mb-4`}>A well-designed gaming header often incorporates elements such as game characters, iconic symbols, vibrant colors, and dynamic visuals to convey excitement, adventure, and the immersive nature of gaming.</div> */}
                    <div className={`${lato.className} md:tw-max-w-[463px] tw-text-sm tw-mb-4`}>Virtual Reality gaming is the latest trend in interactive entertainment. With the technology available today, players can immerse themselves in a fully 3D environment.</div>
                    <Button>Play Now</Button>
                </div>
            </div>
        </div>
    )
}