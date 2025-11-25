import Image from 'next/image'
import { inter, lato } from 'assets/fonts/custom'
import SponsorLogo from './common/SponsorLogo'
import Link from 'next/link'

export default function Footer() {
    const links = [
        {
            title: 'company',
            links: [
                {
                    name: 'products',
                    url: '/products'
                },
                {
                    name: 'apps & games',
                    url: '/apps'
                },
                {
                    name: 'features',
                    url: '/features'
                }
            ]
        },
        {
            title: 'help',
            links: [
                {
                    name: 'support',
                    url: '/support'
                },
                {
                    name: 'about us',
                    url: '/about-us'
                },
                {
                    name: 'contact us',
                    url: '/contact-us'
                }
            ]
        },
        {
            title: 'resources',
            links: [
                {
                    name: 'youtube playlist',
                    url: '/youtube'
                },
                {
                    name: 'blog',
                    url: '/blog'
                },
                {
                    name: 'terms & conditions',
                    url: '/terms'
                }
            ]
        }
    ]

    const socialMedia = [
        {
            img: '/img/gamingwebsite/icons/twitter.png',
            width: 28,
            height: 28
        },
        {
            img: '/img/gamingwebsite/icons/fb.png',
            width: 28,
            height: 28
        }, {
            img: '/img/gamingwebsite/icons/ig.png',
            width: 28,
            height: 28
        },
        {
            img: '/img/gamingwebsite/icons/git.png',
            width: 28,
            height: 28
        }
    ]

    const brands = [
        {
            img: '/img/gamingwebsite/icons/twitch.png',
            width: 99,
            height: 33
        },
        {
            img: '/img/gamingwebsite/icons/roblox.png',
            width: 167,
            height: 30
        },
        {
            img: '/img/gamingwebsite/icons/asus.png',
            width: 147,
            height: 29
        },
        {
            img: '/img/gamingwebsite/icons/canon.png',
            width: 147,
            height: 31
        },
        {
            img: '/img/gamingwebsite/icons/microsoft.png',
            width: 147,
            height: 24
        },
    ]

    return (
        <footer style={{ backgroundImage: `url('/img/gamingwebsite/footer.png')` }} className={`${lato.className} tw-z-50 tw-bg-no-repeat tw-bg-center tw-bg-cover tw-text-white`}>
            <div className='tw-m-auto tw-max-w-gaming tw-w-full tw-px-4 tw-pt-10 md:tw-pt-40 tw-pb-8'>
                <div className='md:tw-max-w-[1000px]'>
                    <div className="tw-flex tw-flex-col md:tw-flex-row tw-gap-4 tw-mb-[89.25px]">
                        <div className='md:tw-w-[45%]'>
                            <div className='tw-mb-4 tw-select-none' >
                                <Image priority src={'/img/gamingwebsite/logo-desktop2.png'} width={334} height={52} alt='clash-of-claws-logo' />
                            </div>
                            {/* <div className='tw-text-sm'> A well-designed gaming header often incorporates elements such as game characters, iconic symbols, vibrant colors, and dynamic visuals .</div> */}
                        </div>
                        <div className='md:tw-w-[55%] tw-flex tw-justify-between tw-flex-wrap'>
                            {links.map(i => (
                                <div className='tw-w-1/2 md:tw-w-auto tw-text-sm' key={i.title}>
                                    <div className='tw-mb-4 tw-font-bold tw-uppercase'>{i.title}</div>
                                    {i.links.map(link => (<Link href={link.url} key={link.url} className='tw-block tw-text-white hover:tw-text-white tw-mb-4 tw-capitalize'>{link.name}</Link>))}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                {/* <SponsorLogo list={brands} style={{ marginBottom: '2rem' }} /> */}
                
                <div className='tw-flex tw-gap-4 md:tw-gap-8 tw-flex-col md:tw-flex-row'>
                    <div className='tw-flex tw-gap-4 md:tw-mb-8'>{socialMedia.map(i => (<Image className='tw-cursor-pointer tw-select-none' key={i.img} src={i.img} width={i.width} height={i.height} alt={i.img} />))}</div>
                    <div>© Copyright 2023, All Rights Reserved by Plush up</div>
                </div>
            </div>
        </footer>
    )
}