import Layout from 'components/GamingWebsite/Layout'
import { Fragment, ReactElement, ReactNode } from 'react'
import Hero from 'components/GamingWebsite/nft/Hero'
import SponsorLogo from 'components/GamingWebsite/common/SponsorLogo'
import Info from 'components/GamingWebsite/nft/Info'
import Tab from 'components/GamingWebsite/common/Tab'
import { inter, lato } from 'assets/fonts/custom'
import Featured from 'components/GamingWebsite/nft/Featured'
import Image from 'next/image'
import Button from 'components/GamingWebsite/common/Button'
import Faq from 'components/GamingWebsite/nft/Faq'
import Promotion from 'components/GamingWebsite/common/Promotion'
import { GetStaticProps } from 'next'
import axios from 'axios'
import { Prizes } from 'types/gamingwebsite'

const DOMAIN = process.env.DOMAIN

const getPrizesByCategory = '/public/getPrizesByCategory'

const Nft = (
    // {prizes}: {prizes: Prizes[]}
) => {
    const list = [
        {
            img: '/img/gamingwebsite/icons/binance.svg',
            width: 300,
            height: 60
        },
        {
            img: '/img/gamingwebsite/icons/ethereum.svg',
            width: 192,
            height: 60
        },
        {
            img: '/img/gamingwebsite/icons/blockchainio.svg',
            width: 395,
            height: 60
        }
    ]

    const nftImages = [
        'https://claclaws.s3.ca-central-1.amazonaws.com/public/prizes/132-1695307586935-568-Panda-18.png',
        'https://claclaws.s3.ca-central-1.amazonaws.com/public/prizes/854-1695308078728-383-Rabbit-9.png',
        'https://claclaws.s3.ca-central-1.amazonaws.com/public/prizes/950-1695306582168-495-Dragon-8.png',
    ]

    const nftImages2 = [
        'https://claclaws.s3.ca-central-1.amazonaws.com/public/prizes/524-1695308095888-469-Rabbit-17.png',
        'https://claclaws.s3.ca-central-1.amazonaws.com/public/prizes/436-1695307500085-644-Panda-4.png',
        'https://claclaws.s3.ca-central-1.amazonaws.com/public/prizes/772-1695307743686-148-PolarBear-6.png'
    ]

    function value(value: string, index: number, array: string[]): ReactNode {
        throw new Error('Function not implemented.')
    }

    return (
        <div className='tw-bg-gradient-nft tw-from-[#DD00B8] tw-to-[#2D1E6B] tw-to-[44.27%]'>
            <Hero />
            <SponsorLogo list={list} style={{ justifyContent: 'center', padding: '1rem' }} />
            <Info />
            <div className='tw-max-w-gaming tw-m-auto tw-p-4 md:tw-text-center tw-text-white'>
                <div className={`${inter.className} tw-text-3xl tw-mb-8`}>Collections</div>
                {/* <Tab list={prizes} /> */}
            </div>
            <Featured title='Featured Artworks' desc='
Explore a captivating collection of virtual NFT artworks, each a masterpiece of digital beauty.'>
                {
                    nftImages.map((value, index) => {
                        if (index < 3) {
                            return (
                                <Fragment key={index}>
                                    <div className="tw-flex tw-justify-center tw-mb-2 tw-select-none">
                                        <Image src={value} alt="nft" width={494} height={640} />
                                    </div>
                                    <div className={`${lato.className} tw-text-sm tw-mb-5`}></div>
                                    <Button>
                                        Live Demo
                                    </Button>
                                </Fragment>
                            )
                        }
                    })
                }
            </Featured>
            <Featured title='Top NFTs' desc='Discover the pinnacle of the NFT world with our handpicked selection of the finest virtual assets.'>
                {nftImages2.map((value, i) => (
                    <Fragment key={i}>
                        <div className="tw-flex tw-justify-center tw-mb-2 tw-select-none">
                            <Image src={value} alt="nft" width={494} height={640} />
                        </div>
                        <div className={`${lato.className} tw-text-sm tw-mb-5`}></div>
                        <Button>
                            Live Demo
                        </Button>
                    </Fragment>
                ))
                }
            </Featured>
            <Faq />
            <Promotion>
                Get ready to collect our NFTs
            </Promotion>
        </div>
    )
}

Nft.getLayout = function getLayout(page: ReactElement) {
    return (
        <Layout> {page} </Layout>
    )
}

export const getStaticProps: GetStaticProps<{
    prizes: any
}> = async () => {
    // const { data } = await axios.get(DOMAIN + getPrizesByCategory)
    // const prizes = data.data
    const urlProduct = 'https://wadxafb8vc.execute-api.ca-central-1.amazonaws.com/dev/v2/claclaws/public/getPrizesByCategory'

    let prizes: any = []
    await fetch(urlProduct)
        .then(data => data.json()).then(data => {
            prizes = data?.data || []
        }).catch(err => {
            prizes = []
        })
    // const data = await fetch(`https://80uh2ips34.execute-api.us-east-1.amazonaws.com/main/v2/claclaws/public/getPrizesByCategory`)
    // const prizes1 = await data.json()
    // const prizes = prizes1.data



    return {
        props: { prizes },
        revalidate: 60
    }
}

export default Nft