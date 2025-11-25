import { inter, lato } from "assets/fonts/custom";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from "swiper";
import Image from "next/image";
import GradientText from "../common/GradientText";
import Button from "../common/Button";
import { gamingGradient } from "utils/color";

export default function Section1() {
    const list = [
        {
            img: '/img/gamingwebsite/image-preview111.png'
        },
        {
            img: '/img/gamingwebsite/image-preview-222.png'
        },
        {
            img: '/img/gamingwebsite/image-preview-333.png'
        },
        {
            img: '/img/gamingwebsite/image-preview111.png'
        }
    ]

    return (
        <div className="tw-px-4 md:tw-px-0 tw-pt-[140px] tw-pb-8">
            <div className={`tw-max-w-[718px] tw-m-auto tw-mb-2 ${inter.className} tw-uppercase tw-text-3xl md:tw-text-5xl tw-text-white tw-text-center`}>
                choose your <br /> <GradientText gradientColor={gamingGradient}>favorite</GradientText> game
            </div>
            <div className={`${lato.className} tw-max-w-[518px] tw-m-auto tw-text-white tw-mb-12 tw-text-center tw-text-sm`}>
                Offer sneak peeks and previews of upcoming games, including trailers, screenshots, and information about release.
            </div>
            <Swiper
                loop
                autoplay={{
                    delay: 5000,
                    disableOnInteraction: false
                }}
                breakpoints={{
                    768: {
                        slidesPerView: 2
                    }
                }}
                slidesPerView={1}
                spaceBetween={16}
                centeredSlides
                modules={[Autoplay]}
            >
                {list.map((i, idx) => <SwiperSlide key={idx}>
                    {({ isActive }) => (
                        <div className={`tw-transition-all ${isActive ? 'tw-scale-100' : 'tw-scale-75'}`}>
                            <Image src={i.img} width={1418} height={989} alt="game-preview" />
                        </div>
                    )}
                </SwiperSlide>)}
            </Swiper>
            <div className="tw-mt-8 tw-flex tw-justify-center tw-gap-4">
                <Button>View All</Button>
                <Button>Play Now</Button>
            </div>
        </div>
    )
}