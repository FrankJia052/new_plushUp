import Image from "next/image"
import { CSSProperties } from "react"

type Props = {
    list: {
        img: string,
        width: number,
        height: number
    }[]
    style?: CSSProperties
}

export default function SponsorLogo({ list, style }: Props) {
    return (
        <div className='tw-flex tw-gap-6 md:tw-gap-8 tw-flex-wrap' style={style}>
            {list.map(i => (<Image className='tw-select-none' key={i.img} src={i.img} width={i.width} height={i.height} alt={i.img} />))}
        </div>
    )
}