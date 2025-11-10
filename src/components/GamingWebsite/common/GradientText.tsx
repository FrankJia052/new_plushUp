import { CSSProperties, ReactNode } from "react";

type Props = { 
    gradientColor: string
    children: ReactNode 
    enableHover?: boolean
    parentHover?: boolean
    style?: CSSProperties
}

export default function GradientText({ gradientColor, children, enableHover, parentHover,style }: Props) {
    return (
        <span style={style} className={`tw-leading-normal tw-transition-all ${gradientColor} ${enableHover ? `tw-text-white ${parentHover ? 'group-' : ''}hover:tw-bg-gradient-to-r ${parentHover ? 'group-' : ''}hover:tw-text-transparent ${parentHover ? 'group-' : ''}hover:tw-bg-clip-text` : `tw-bg-gradient-to-r tw-font-extrabold tw-text-transparent tw-bg-clip-text`}`}>
        {/* <span className={`tw-leading-normal tw-transition-all ${gradientColor} ${enableHover ? `tw-text-white hover:tw-bg-gradient-to-r  hover:tw-text-transparent hover:tw-bg-clip-text` : `tw-bg-gradient-to-r tw-font-extrabold tw-text-transparent tw-bg-clip-text`}`}> */}
            {children}
        </span>
    )
}