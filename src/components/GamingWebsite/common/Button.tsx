import { inter } from "assets/fonts/custom";
import { CSSProperties, ReactNode } from "react";
import { gamingGradient, gamingGradientHover } from "utils/color";

type Props = {
    children: ReactNode
    clickMethod?: () => void
    style?: CSSProperties
}

export default function Button({ children, clickMethod, style }: Props) {
    return (
        <button style={style} className={`${inter.className} tw-rounded tw-px-4 tw-py-[0.6rem] tw-mt-3 tw-bg-[#C675FE] hover:tw-opacity-90 tw-transition-[opacity]  tw-uppercase tw-text-white tw-group`} onClick={clickMethod}>
            {/* <span className={`tw-leading-normal tw-transition-all ${gamingGradient} tw-text-white group-hover:tw-bg-gradient-to-r  group-hover:tw-text-transparent group-hover:tw-bg-clip-text`}> */}
            <span>
                {children}
            </span>
        </button>
    )
}