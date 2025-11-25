import Image from "next/image"
import { inter, lato } from "assets/fonts/custom";
import useIntersectionObserver from "hooks/useIntersectionObserver";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Variants, motion } from 'framer-motion'
import { useRouter } from "next/router";
import { useCookies } from 'react-cookie'
import jwt_decode from "jwt-decode";

type Props = {
    stickyDefault?: boolean
    isFullWidth?: boolean
}

const Path = (props: any) => (
    <motion.path
        fill="transparent"
        strokeWidth="3"
        stroke="white"
        strokeLinecap="round"
        {...props}
    />
);

const HamburgerIcon = ({ clickEvent }: { clickEvent: () => void }) => {
    return (
        <button onClick={clickEvent} className="tw-align-middle">
            <svg width="23" height="23" viewBox="0 0 23 23">
                <Path
                    variants={{
                        closed: { d: "M 2 2.5 L 20 2.5" },
                        open: { d: "M 3 16.5 L 17 2.5" }
                    }}
                />
                <Path
                    d="M 2 9.423 L 20 9.423"
                    variants={{
                        closed: { opacity: 1 },
                        open: { opacity: 0 },
                        transition: {
                            duration: 0.1
                        }
                    }}
                />
                <Path
                    variants={{
                        closed: { d: "M 2 16.346 L 20 16.346" },
                        open: { d: "M 3 2.5 L 17 16.346" }
                    }}
                />
            </svg>
        </button>
    )
}

export default function Header({ stickyDefault, isFullWidth }: Props) {
    const ref = useRef(null)
    const entry = useIntersectionObserver(ref)
    const [menuOpen, setMenuOpen] = useState(false)
    const router = useRouter()
    const [cookies, setCookie, removeCookie] = useCookies(['authorization']);
    const [user, setUser] = useState('')
    const [dropdownVisible, setDropdownVisible] = useState(false)

    useEffect(() => {
        if (cookies.authorization) {
            const decoded: any = jwt_decode(cookies.authorization)
            setUser(decoded.user.userName)
        }
    }, [])

    const list = [
        {
            name: 'PRODUCTS',
            url: '/products'
        },
        {
            name: 'NFTs',
            url: '/nft'
        },
        // {
        //     name: 'BLOG',
        //     url: '/blog'
        // },
        {
            name: 'ABOUT',
            url: '/about-us'
        },
        {
            name: 'CONTACT',
            url: '/contact-us'
        }
    ]

    useEffect(() => {
        setMenuOpen(false)
    }, [router])

    const menu: Variants = {
        open: {
            opacity: 1,
            inset: '0',
            transition: {
                staggerChildren: 0.1
            }
        },
        closed: {
            opacity: 0,
            inset: ' 0 0 100% 0',
            transition: {
                staggerChildren: 0.1,
                staggerDirection: -1,
                delay: 0.5
            }
        }
    }

    const items = {
        open: {
            y: 0,
            opacity: 1
        },
        closed: {
            y: 50,
            opacity: 0
        }
    }

    const signOut = () => {
        removeCookie('authorization')
        setUser('')
        router.replace('/')
    }

    return (
        <>
            <div ref={ref} className={`tw-absolute tw-top-0 tw-left-0 tw-right-0 tw-h-16 -tw-z-10`} />
            <header className={`tw-z-50 tw-fixed tw-left-0 tw-right-0 tw-transition-all tw-duration-300 tw-bg-opacity-90 ${stickyDefault ? 'tw-bg-black' : ''} ${entry?.isIntersecting && !stickyDefault ? '' : 'tw-bg-black'}`}>
                <div className={`${!isFullWidth && 'tw-max-w-gaming'} tw-w-full tw-m-auto tw-px-4 ${entry?.isIntersecting && !stickyDefault && !isFullWidth ? 'tw-py-8' : 'tw-py-4'} tw-transition-all tw-flex tw-justify-between tw-items-center tw-gap-8`}>
                    <div className="tw-hidden md:tw-block tw-select-none ">
                        <Link href="/">
                            {isFullWidth ? <Image priority src={'/img/gamingwebsite/logo-mobile.png'} width={36} height={32} alt='clash-of-claws-logo' /> : <Image priority src={'/img/gamingwebsite/logo-desktop2.png'} width={204} height={52} alt='clash-of-claws-logo' />}
                        </Link>
                    </div>
                    <div className="tw-block md:tw-hidden tw-select-none">
                        <Link href="/">
                            <Image priority src={'/img/gamingwebsite/logo-mobile.png'} width={46} height={52} alt='clash-of-claws-logo' />
                        </Link>
                    </div>
                    <nav className={`tw-hidden md:tw-flex md:tw-gap-8 tw-text-white tw-text-sm ${lato.className}`}>
                        {list.map(i => (<div key={i.name} className="tw-group tw-relative tw-uppercase tw-cursor-pointer">
                            <Link href={i.url} style={{color: "white"}} className={`tw-text-white ${router.pathname === i.url? 'tw-font-bold' : ''}`}>{i.name}</Link>
                            <div className="tw-absolute tw-inset-x-0 tw-h-[1px] tw-origin-right tw-scale-x-0 group-hover:tw-origin-left group-hover:tw-scale-x-100 tw-transition-[transform] tw-duration-300 tw-bg-white" />
                        </div>))}
                        {user ? (
                            <div className="tw-relative" onMouseEnter={() => setDropdownVisible(!dropdownVisible)} onMouseLeave={() => setDropdownVisible(!dropdownVisible)}>
                                <div className="tw-text-sm"><span className="tw-uppercase tw-mr-2">Welcome Back,</span>{user}!</div>
                                {dropdownVisible && <div className="tw-absolute tw-w-full tw-p-4 tw-bg-black tw-text-white [&>*]:tw-uppercase [&>*]:tw-cursor-pointer">
                                    <div className="tw-mb-2"><Link href='/user' style={{color: 'white', display: 'block'}}>Profile</Link></div>
                                    <div className="tw-mb-0" onClick={signOut}>Sign Out</div>
                                </div>}
                            </div>) : (
                            <div className="tw-group tw-relative tw-uppercase tw-cursor-pointer">
                                <Link href='/login' style={{ color: 'white' }}>Sign In</Link>
                                <div className="tw-absolute tw-inset-x-0 tw-h-[1px] tw-origin-right tw-scale-x-0 group-hover:tw-origin-left group-hover:tw-scale-x-100 tw-transition-[transform] tw-duration-300 tw-bg-white" />
                            </div>)}
                    </nav>
                    <motion.div className="tw-select-none md:tw-hidden" animate={menuOpen ? 'open' : 'closed'}>
                        <HamburgerIcon clickEvent={() => setMenuOpen(!menuOpen)} />
                        <motion.div className={`${inter.className} tw-overflow-hidden tw-fixed tw-inset-0 tw-px-4 ${entry?.isIntersecting && !stickyDefault ? 'tw-py-8' : 'tw-py-4'} tw-transition-[padding] tw-bg-black tw-bg-opacity-90 tw-text-white tw-text-3xl tw-flex tw-flex-col tw-justify-between`} variants={menu}>
                            <motion.div className="tw-text-right">
                                <HamburgerIcon clickEvent={() => setMenuOpen(!menuOpen)} />
                            </motion.div>
                            <motion.div>
                                {list.map(i => (
                                    <motion.div key={i.name} className="tw-pb-8 last:tw-pb-0 tw-cursor-pointer" variants={items} whileTap={{ scale: 0.95 }} transition={{ type: 'spring', damping: 10, stiffness: 200 }}>
                                        <Link href={i.url} style={{ color: 'white' }}>{i.name}</Link>
                                    </motion.div>
                                ))}
                                {user ? <motion.div variants={items} whileTap={{ scale: 0.95 }} transition={{ type: 'spring', damping: 10, stiffness: 200 }}><Link href='/user' style={{ color: 'white' }}>PROFILE</Link></motion.div> : <motion.div variants={items} whileTap={{ scale: 0.95 }} transition={{ type: 'spring', damping: 10, stiffness: 200 }} className="tw-group tw-relative tw-uppercase tw-cursor-pointer">
                                    <Link href='/user' style={{ color: 'white' }}>Sign In</Link>
                                    <div className="tw-absolute tw-inset-x-0 tw-h-[1px] tw-origin-right tw-scale-x-0 group-hover:tw-origin-left group-hover:tw-scale-x-100 tw-transition-[transform] tw-duration-300 tw-bg-white" />
                                </motion.div>}
                            </motion.div>
                        </motion.div>
                    </motion.div>
                </div>
            </header>
        </>
    )
}