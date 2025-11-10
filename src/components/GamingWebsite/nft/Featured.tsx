import { inter, lato } from "assets/fonts/custom"
import ListView from "../common/ListView"
import { Fragment, ReactNode } from "react"
import Image from "next/image"
import Button from "../common/Button"

type Props = {
    title: string
    desc: string
    children: ReactNode
}

const Featured = ({title, desc, children}: Props) => {
    return (
        <div className="tw-max-w-gaming tw-m-auto tw-px-4 tw-py-12 tw-cursor-pointer">
            <div className="tw-mb-8 md:tw-text-center tw-text-white">
                <div className={`${inter.className} tw-text-3xl tw-mb-4`}>{title}</div>
                <div className={`${lato.className} tw-text-white tw-text-opacity-50 tw-text-sm`}>{desc}</div>
            </div>
            <ListView>
                {children}
            </ListView>
        </div>
    )
}

export default Featured