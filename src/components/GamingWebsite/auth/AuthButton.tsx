import { inter } from "assets/fonts/custom"
import { CSSProperties, ReactNode } from "react"

type Props = {
    children: ReactNode
    clickMethod?: () => void
    style?: CSSProperties
    disabled?: boolean
}

export default function AuthButton({ children, clickMethod, style, disabled }: Props) {
    return (
        <button disabled={disabled} style={style} className={`${inter.className} tw-rounded-xl tw-px-4 tw-py-[0.6rem] tw-bg-[#C675FE] hover:tw-opacity-90 tw-transition-all tw-uppercase tw-text-white tw-group tw-border-2 tw-border-[#C675FE] disabled:tw-text-[#e5e5e5] disabled:tw-bg-white disabled:tw-border-[#e5e5e5]`} onClick={clickMethod}>
            {/* <span className={`tw-leading-normal tw-transition-all ${gamingGradient} tw-text-white group-hover:tw-bg-gradient-to-r  group-hover:tw-text-transparent group-hover:tw-bg-clip-text`}> */}
            <span>
                {children}
            </span>
        </button>
    )
}