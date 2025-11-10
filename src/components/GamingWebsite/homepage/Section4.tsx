import { lato } from "assets/fonts/custom";
import Image from "next/image";
import { Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

export default function Section4() {
    const list = [{
        name: 'John Muffins',
        desc: 'Clash of The Claws is a fun and engaging virtual reality game that is sure to bring hours of entertainment. The game is set in a realistic 3D environment with realistic physics and real-life objects. The objective of the game is to use the claw to grab prizes from the machine. The game also has a scoring system, and players can compete for the highest score.',
        image: '/img/gamingwebsite/keith/nice_lake.jpg'
    },
    {
        name: 'Kathryn Murphy',
        desc: 'The game itself is very enjoyable and it\'s quite challenging to make sure you grab the right prizes. I had a lot of fun playing this game and it\'s definitely something that I would recommend to anyone looking for a fun and engaging virtual reality experience. I highly recommend this game to anyone looking for an immersive and enjoyable VR experience.',
        image: '/img/gamingwebsite/keith/nice_car.jpg'
    },
    {
        name: 'Arlene McDaniels',
        desc: 'I recently had the pleasure of trying out Clash of The Claws and I have to say that it was an incredibly immersive and engaging experience. The game itself is quite simple; you use a virtual claw to try and grab prizes from a virtual claw machine. The graphics are quite detailed. The controls are incredibly intuitive and it was easy to figure out how to use the claw to grab prizes.',
        image: '/img/gamingwebsite/keith/falls.jpg'
    }]

    return (
        <div className="tw-m-auto tw-max-w-gaming tw-px-4 tw-pt-4 tw-pb-16">
            <Swiper
                pagination={{
                    dynamicBullets: true,
                    clickable: true,
                    renderBullet: (index, classname) => {
                        return `<span style="background-color: #EC29FC" class="${classname}"></span>`
                    }
                }}
                slidesPerView={1}
                breakpoints={{
                    768: {
                        slidesPerView: 2
                    }
                }}
                spaceBetween={16}
                modules={[Pagination]}
                className="review-swiper"
            >
                {list.map((i, idx) => <SwiperSlide key={idx}>
                    <div className="tw-relative tw-border tw-border-opacity-20 tw-border-white tw-rounded-xl tw-backdrop-blur-xl tw-bg-white tw-bg-opacity-10 tw-my-12 tw-px-4 tw-pb-4 tw-pt-8 tw-text-white">
                        <Image style={{ position: 'absolute', top: 0, right: '10%', transform: 'translateY(-50%)' }} src='/img/gamingwebsite/review-decor.png' alt="review-rating" width={100} height={79} />
                        <Image src='/img/gamingwebsite/rating.png' alt="review-rating" width={129} height={25} />
                        <div className={`${lato.className} mt-4`}>{i.desc}</div>
                        <div className="tw-h-[1px] my-4 tw-bg-gradient-to-r tw-from-[#fff] tw-to-[rgba(255, 255, 255, 0.00)]"></div>
                        <div className="tw-flex tw-justify-between tw-gap-8">
                            <div className="tw-flex tw-gap-4 tw-items-center">
                                {/* <div className="tw-rounded-full tw-w-[61px] tw-h-[61px] ">
                                    <Image src="/img/gamingwebsite/keith/nice_lake.png" alt="Nice Lake" width={61} height={61}/>
                                </div> */}
                                <Image src={i.image} alt="Nice Lake" width={61} height={61}  className="tw-rounded-full tw-w-[61px] tw-h-[61px]"/>
                                <div>
                                    <div>{i.name}</div>
                                    {/* <div>McDonald's</div> */}
                                </div>
                            </div>
                            <Image style={{ objectFit: 'contain' }} src='/img/gamingwebsite/review-verified.png' alt="review-rating" width={85} height={24} />
                        </div>
                    </div>
                </SwiperSlide>)}
            </Swiper>
        </div>
    )
}