import { Avatar, useMediaQuery } from "@mui/material"
import { inter, lato } from "assets/fonts/custom"
import Layout from "components/GamingWebsite/Layout"
import Image from "next/image"
import { ReactElement } from "react"
import { motion } from 'framer-motion'
import arrow from '/public/img/gamingwebsite/right-arrow.svg'
import frame1 from '/public/img/gamingwebsite/frame1.png'
import frame2 from '/public/img/gamingwebsite/frame2.png'
import frame3 from '/public/img/gamingwebsite/frame3.png'


const AboutUs = () => {
    const features = [
        {
            img: '/img/gamingwebsite/about-feature-1.png',
            desc: 'A virtual claw-machine arcade which allows players to win real prizes'
        },
        {
            img: '/img/gamingwebsite/about-feature-2.png',
            desc: 'It can be played on mobile phones or using a Virtual Reality headset'
        }
    ]

    const industries = [
        {
            img: '/img/gamingwebsite/about-industry-1.png',
            title: 'Gaming Industry',
            desc: 'Explore the future of gaming in this exciting crossover - VR technology meets the thrill of the arcade game.'
        },
        {
            img: '/img/gamingwebsite/about-industry-2.png',
            title: 'NFT Industry',
            desc: 'Discover how our use of blockchain technology and NFTs enhances in-game assets and raises the value of collectibles.'
        },
        {
            img: '/img/gamingwebsite/about-industry-3.png',
            title: 'Publishing Industry',
            desc: 'Experience the next generation of imagination with a unique distribution model that makes use of NFTs for physical merchandise.'
        }
    ]

    const gameplay = [
        {
            img: '/img/gamingwebsite/about-feature-2.png',
            title: 'Experience'
        },
        {
            img: '/img/gamingwebsite/about-feature-2.png',
            title: 'Zones'
        },
        {
            img: '/img/gamingwebsite/about-feature-2.png',
            title: 'Machines'
        },
        {
            img: '/img/gamingwebsite/about-feature-2.png',
            title: 'Prizes'
        }
    ]

    const stagger = {
        show: {
            transition: {
                staggerChildren: 0.3
            }
        },
        hidden: {
            transition: {
                staggerChildren: 0.2
            }
        }
    }

    const itemVariants = {
        show: {
            y: 0,
            opacity: 1
        },
        hidden: {
            y: 50,
            opacity: 0
        }
    }

    const gameplayVariants = {
        show: {
            x: 0,
            opacity: 1
        },
        hidden: {
            x: -100,
            opacity: 0
        }
    }

    const md = useMediaQuery('(min-width: 768px)')

    return (
        <div className="tw-bg-[#2D1E6B]">
            <div className="tw-aspect-[1340/1774] md:tw-aspect-[1443/535] tw-p-4 tw-flex tw-justify-center tw-items-center tw-text-center tw-text-white">
                <Image priority alt="bg" src={md ? '/img/gamingwebsite/about-hero.png' : '/img/gamingwebsite/about-hero-mobile.png'} width={md ? 2792 : 1340} height={md ? 1036 : 1774} style={{ position: 'absolute', inset: '0', objectFit: 'cover' }} />
                <div className="tw-z-10">
                    <div className={`${inter.className} tw-text-3xl md:tw-text-5xl tw-mb-4`}>About Us</div>
                    <div className={`${lato.className} tw-text-sm`}>Let's claw Online!</div>
                </div>
            </div>
            <div className="tw-max-w-[850px] tw-m-auto md:tw-text-center tw-px-4 tw-pt-8 tw-pb-4 md:tw-pt-16 md:tw-pb-12 tw-text-white">
                <div className={`${inter.className} tw-mb-8 md:tw-mb-12 tw-text-3xl md:tw-text-4xl`}>Clash of the Claws</div>
                <div className="tw-flex tw-flex-col md:tw-flex-row tw-gap-4 md:tw-gap-12">
                    {features.map(i => (
                        <div key={i.desc} className="tw-flex tw-flex-row md:tw-flex-col tw-gap-4 tw-items-center">
                            <Avatar
                                src={i.img}
                                sx={theme => ({
                                    width: 50,
                                    height: 50,
                                    boxShadow: '0px 14px 10px 0px rgba(0, 0, 0, 0.25)',
                                    [theme.breakpoints.up(768)]: {
                                        width: 150,
                                        height: 150,
                                    },
                                })} />
                            <div className={`${lato.className} tw-text-sm/relaxed`}>{i.desc}</div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="tw-max-w-gaming tw-m-auto tw-px-4 tw-py-8 tw-text-white md:tw-text-center">
                <div className={`${inter.className} tw-text-3xl md:tw-text-4xl tw-mb-8`}>The Industries</div>
                <motion.div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-3 tw-gap-4" variants={stagger} whileInView='show' initial='hidden'>
                    {industries.map(i => (
                        <motion.div key={i.title} variants={itemVariants}>
                            <Image alt="industry" src={i.img} width={390} height={250} style={{ width: '100%', objectFit: 'cover', borderRadius: '12px', boxShadow: '0px 14px 10px 0px rgba(0, 0, 0, 0.25)' }} />
                            <div className={`${inter.className} tw-text-lg tw-mt-4 tw-mb-2`}>{i.title}</div>
                            <div className={`${lato.className} tw-text-sm/relaxed`}>{i.desc}</div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
            <div className="tw-max-w-gaming tw-m-auto tw-px-4 tw-py-8 tw-text-white">
                <div className={`${inter.className} tw-text-3xl md:tw-text-4xl tw-mb-8 md:tw-text-center`}>The Game</div>
                <div className="tw-mb-8 md:tw-mb-16 tw-flex tw-flex-col md:tw-flex-row tw-items-center tw-gap-4 md:tw-gap-8 [&>*]:tw-flex-1">
                    <div>
                        <Image alt="industry" src='/img/gamingwebsite/about-game-1.png' width={587} height={428} style={{ width: '100%', objectFit: 'cover', borderRadius: '12px', boxShadow: '0px 14px 10px 0px rgba(0, 0, 0, 0.25)' }} />
                    </div>
                    <div>
                        <div className={`${inter.className} tw-text-lg tw-mb-2`}>The Arcade</div>
                        <div className={`${lato.className} tw-text-sm/relaxed`}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</div>
                    </div>
                </div>
                <div className="tw-mb-8 md:tw-mb-16 tw-flex tw-flex-col md:tw-flex-row tw-items-center tw-gap-8">
                    <div className="tw-flex-[30%]">
                        <div className={`${inter.className} tw-text-lg tw-mb-2`}>Gameplay</div>
                        <div className={`${lato.className} tw-text-sm/relaxed`}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</div>
                    </div>
                    <motion.div className="tw-flex-[70%] tw-w-full tw-flex tw-flex-wrap tw-gap-4 tw-items-center tw-justify-center md:tw-justify-end" variants={stagger} whileInView='show' initial='hidden'>
                        {gameplay.map((i, idx) => (
                            <motion.div key={i.title} className="tw-flex tw-gap-4 tw-items-center" variants={gameplayVariants}>
                                <div>
                                    <Avatar
                                        src={i.img}
                                        sx={theme => ({
                                            width: 80,
                                            height: 80,
                                            margin: '0 auto 1rem auto',
                                            boxShadow: '0px 14px 10px 0px rgba(0, 0, 0, 0.25)',
                                            [theme.breakpoints.up(768)]: {
                                                width: 150,
                                                height: 150,
                                            },
                                        })} />
                                    <div className={`${inter.className} tw-text-center tw-text-sm/relaxed`}>{i.title}</div>
                                </div>
                                {idx !== gameplay.length - 1 && <Image src={arrow} alt="arrow-right" width={30} height={30} style={{ width: 30, height: 30 }} />}
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
                <div className="tw-flex tw-flex-col md:tw-flex-row tw-items-center tw-gap-4 md:tw-gap-8 [&>*]:tw-flex-1">
                    <div>
                        <Image alt="industry" src='/img/gamingwebsite/about-avatar.png' width={587} height={428} style={{ width: '100%', objectFit: 'cover', borderRadius: '12px', boxShadow: '0px 14px 10px 0px rgba(0, 0, 0, 0.25)' }} />
                    </div>
                    <div>
                        <div className={`${inter.className} tw-text-lg tw-mb-2`}>Avatars</div>
                        <div className={`${lato.className} tw-text-sm/relaxed`}>It provides unique customization options as well as reducing the development cost for creating new avatars</div>
                    </div>
                </div>
            </div>
            <div className="tw-max-w-gaming tw-m-auto tw-px-4 tw-pt-[2rem] tw-pb-[7rem]">
                <div className={`${inter.className} tw-text-3xl md:tw-text-4xl tw-pb-10 md:tw-text-center tw-text-white`}>Gameplay Demo</div>
                <div className="tw-aspect-video tw-rounded-xl tw-relative  tw-bg-red-200 tw-p-[0.72rem] tw-mt-9 tw-bg-gradient-to-br tw-from-[#6EE7B2] tw-via-[#3B82F6] tw-to-[#9333EA]">
                    {/* <iframe width="100%" height="100%"  src="https://www.youtube.com/embed/0y-NBlbsrcc?si=bXyXGrJy1JDNQG5Y&amp;controls=0" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"  ></iframe> */}
                    <iframe width="100%" height="100%" className="" src="https://www.youtube.com/embed/0y-NBlbsrcc?si=aqlV5_Fi2mNN6bHD" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"></iframe>
                    <Image src={frame1} alt="framename"  className="tw-w-[calc(100%_-_40vw)] tw-absolute tw-bottom-[calc(90%-2.9%] tw-bottom-[-22px] tw-left-[47%] tw-translate-x-[-45%]"></Image>
                    <Image src={frame3} alt="frameborder" className="tw-absolute tw-top-[50%] tw-translate-y-[-50%] tw-left-[-1px] tw-w-3"></Image>
                    <Image src={frame3} alt="frameborder" className="tw-absolute tw-top-[50%] tw-translate-y-[-50%] tw-right-[0%] tw-w-3"></Image>

                </div>

            </div>
        </div>
    )
}

AboutUs.getLayout = function getLayout(page: ReactElement) {
    return (
        <Layout>{page}</Layout>
    )
}

export default AboutUs