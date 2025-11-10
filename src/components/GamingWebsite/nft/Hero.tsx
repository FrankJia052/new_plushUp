import { inter, lato } from "assets/fonts/custom"
import GradientText from "../common/GradientText"
import Button from "../common/Button"
import Counter from "../common/Counter"
import { gamingGradient } from "utils/color"
import AnimateGallery from "../common/AnimateGallery"

export default function Hero() {
    const list = [
        {
            number: 37,
            text: 'Artworks'
        },
        {
            number: 20,
            text: 'Artists'
        },
        {
            number: 99,
            text: 'Auctions'
        },
    ]

    const images = [
        {
            img: '/img/gamingwebsite/nft-gallery-1.png',
            width: 187,
            height: 140
        },
        {
            img: '/img/gamingwebsite/nft-gallery-2.png',
            width: 187,
            height: 220
        },
        {
            img: '/img/gamingwebsite/nft-gallery-3.png',
            width: 187,
            height: 127
        },
        {
            img: '/img/gamingwebsite/nft-gallery-4.png',
            width: 187,
            height: 108
        },
        {
            img: '/img/gamingwebsite/nft-gallery-5.png',
            width: 187,
            height: 220
        },
        {
            img: '/img/gamingwebsite/nft-gallery-6.png',
            width: 187,
            height: 159
        },
        {
            img: '/img/gamingwebsite/nft-gallery-7.png',
            width: 187,
            height: 176
        },
        {
            img: '/img/gamingwebsite/nft-gallery-8.png',
            width: 187,
            height: 176
        }
    ]

    return (
        <div className="tw-flex tw-items-center tw-gap-12 tw-m-auto tw-max-w-gaming tw-w-full tw-px-4 tw-pt-28 tw-pb-8 md:tw-pb-16">
            <div className="tw-flex-1">
                <div className={`${inter.className} tw-uppercase tw-text-3xl md:tw-text-5xl/snug tw-text-white tw-mb-6`}><span>Create, Sell & Collect Your Own Creative</span> <GradientText gradientColor={gamingGradient}>NFT</GradientText></div>
                <div className={`${lato.className} tw-text-sm tw-text-white tw-text-opacity-50 tw-leading-loose tw-mb-4`}>Playing electronic games, whether through consoles, computers, mobile phones or another medium all together. Gaming is a nuanced term that suggests regular gameplay, possibly as a hobby.</div>
                <div className="tw-mb-4">
                    <Button>WIN NFT</Button>
                </div>
                <div className="tw-flex tw-gap-8 tw-text-white">
                    {list.map(i => (
                        <div className="tw-text-center" key={i.text}>
                            <div className={`tw-font-bold ${inter.className} tw-text-2xl tw-mb-2`}><Counter from={0} to={i.number} duration={5} />k+</div>
                            <div className={`${lato.className} tw-capitalize`}>{i.text}</div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="tw-flex-1 tw-hidden md:tw-block">
                <AnimateGallery images={images}/>
            </div>
        </div>
    )
}