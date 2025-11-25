import Button from "components/GamingWebsite/common/Button"
import GradientText from "../common/GradientText"
import { gamingGradient } from "utils/color"
import product1 from "../../../../public/img/gamingwebsite/product1.png"
import product2 from "../../../../public/img/gamingwebsite/product2.png"
import product3 from "../../../../public/img/gamingwebsite/product3.png"
import product4 from "../../../../public/img/gamingwebsite/product4.png"
import { Swiper, SwiperSlide } from 'swiper/react';
import SwiperCore, { Navigation, Pagination, Scrollbar, A11y, EffectCoverflow, EffectCards } from 'swiper';

import Image from "next/image"


const MiddleCard = () => {
    SwiperCore.use([Navigation, Pagination, Scrollbar, A11y, EffectCoverflow]);

    const SliderImages = ['/img/gamingwebsite/product1.png', '/img/gamingwebsite/product2.png', '/img/gamingwebsite/product4.png','/img/gamingwebsite/product1.png', product4, '/img/gamingwebsite/product2.png']



    return (
        <div className="tw-my-8">
            <div className="tw-max-w-xl tw-mx-auto tw-mb-4">
                <div className="tw-flex tw-relative tw-p-6  tw-mx-auto ">

                    <Swiper
                    style={{ perspective:"1115px"}}
                        loop
                        grabCursor={true}
                        effect="coverflow"
                        
                        centeredSlides
                        coverflowEffect={{
                            stretch: 100,
                            rotate: 0,
                            depth: 200,
                            slideShadows: false,
                            scale:1
                        }}
                        breakpoints={{
                            768: {
                                slidesPerView: 2,
                               
                            },
                            368: {
                                slidesPerView: 2
                            },
                            268: {
                                slidesPerView: 1
                            },
                            200:{
                                slidesPerView:1
                            }
                        }}
                        navigation={{
                            nextEl: '.swiper-button-next',
                            prevEl: '.swiper-button-prev',

                        }}
                        slidesPerView={2}
                        spaceBetween={16}
                    >
                        {SliderImages.map((i, idx) => <SwiperSlide key={idx}>
                            {({ isActive }) => (
                                <div className={`tw-transition-all tw-h-full ${isActive ? 'tw-scale-100' : 'tw-scale-100'}`}>

                                    <Image src={i} width={4000} height={1000} alt="game-preview" className=" tw-bg-gradient-to-r  tw-from-[#9333EA] tw-via-[#3B82F6] tw-to-[#6EE7B7] tw-object-cover tw-h-full tw-rounded-md  tw-p-1  tw-h-ful" />
                                </div>
                            )}
                        </SwiperSlide>)}
                    </Swiper>
                        <div className="slider-controller">
                            <div className="swiper-button-prev slider-arrow tw-m-[-5%] sm:tw-m-[-10%]">
                            </div>

                           
                            <div className="swiper-button-next slider-arrow tw-m-[-5%] sm:tw-m-[-10%]  ">
                            </div>
                        </div>


                    {/* <div className=" ">
                        <Image src={product1} alt="nft" className="tw-p-1" />
                    </div>
                    <div className="">
                        <Image src={product3} alt="nft" className="tw-p-1" />
                    </div>
                    <div className="">
                        <Image src={product1} alt="nft" className="tw-p-1" />
                    </div> */}

                </div>
            </div>
            <div className="tw-text-white tw-max-w-md tw-mx-auto tw-flex tw-flex-col tw-gap-y-2 sm:tw-gap-y-4 md:tw-gap-y-2">
                <div className="tw-text-center">
                    <h1 className="tw-m-0 sm:tw-text-4xl tw-text-white">Awesome
                        <GradientText
                            style={{ marginInline: '10px' }}
                            gradientColor={gamingGradient}>NFTS</GradientText>
                        Art</h1>
                    <h1 className="tw-m-0 sm:tw-text-4xl tw-text-white">Sell & Earn</h1>
                </div>
                <div className="tw-text-center tw-b-red-300 tw-text-[14px] md:tw-text-[16px]">
                    <p className="tw-mb-0 tw-p-4 ">
                        With Brandname you can now easily trade your NFTs with a Fast and huge bid.We have the best gas fee ,friendly with the price and value of your asset
                    </p>
                </div>
                <div className="tw-text-center tw-m-0">
                    <Button style={{ margin: 0 }}>
                        Show More
                    </Button>
                </div>
            </div>
        </div>
    )
}
export default MiddleCard