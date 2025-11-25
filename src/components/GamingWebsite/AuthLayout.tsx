import Image from "next/image"
import Link from "next/link"
import { ReactNode } from "react"

type Props = {
    children: ReactNode,
    background: string
}

const AuthLayout = ({ children, background }: Props) => {
    return (
        <div className="tw-h-screen tw-flex tw-flex-col tw-overflow-auto tw-p-4 md:tw-px-12 md:tw-py-8">
            <Image priority src={background} width={1920} height={1080} alt='clash-of-claws-background' style={{position: 'fixed', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: '-10', userSelect: 'none'}}/>
            <Link href='/'>
                <Image priority src={'/img/gamingwebsite/logo-desktop2.png'} width={334} height={52} alt='clash-of-claws-logo' style={{userSelect: 'none'}}/>
            </Link>
            <section className="tw-mt-4 tw-flex-1">{children}</section>
        </div>
    )
}

export default AuthLayout