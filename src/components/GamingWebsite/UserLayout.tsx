import { ReactNode, useState } from "react"
import Header from "./Header"
import { useRouter } from "next/router"
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import PersonIcon from '@mui/icons-material/Person';
import InventoryIcon from '@mui/icons-material/Inventory';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import LockIcon from '@mui/icons-material/Lock';
import Link from "next/link";
import { inter, interContent } from "assets/fonts/custom";

type Props = {
    children: ReactNode
}

const UserLayout = ({ children }: Props) => {
    const router = useRouter()
    const menu = [
        {
            name: 'PERSONAL INFORMATION',
            url: '/user',
            icon: <PersonIcon fontSize="small" />
        },
        {
            name: 'INVENTORY',
            url: '/user/inventory',
            icon: <InventoryIcon fontSize="small" />
        },
        {
            name: 'DAILY REWARD',
            url: '/daily-reward',
            icon: <EmojiEventsIcon fontSize="small" />
        },
        {
            name: 'CHANGE PASSWORD',
            url: '/user/change-password',
            icon: <LockIcon fontSize="small" />
        }
    ]

    const [sideMenuOpen, setSideMenuOpen] = useState(false)

    return <div className="tw-bg-black tw-h-screen ">
        <Header isFullWidth />
        <div className="tw-pt-20">
            <div className={`tw-m-auto tw-p-4 tw-flex tw-flex-col md:tw-flex-row tw-gap-4 tw-text-xs tw-text-white ${interContent.className}`}>
                <div className="md:tw-basis-[300px]">
                    <h1 className={`${inter.className} tw-hidden md:tw-block tw-text-white tw-m-0`}>Profile</h1>
                    <div className={`${inter.className} tw-flex tw-justify-between md:tw-hidden tw-text-white`} onClick={() => setSideMenuOpen(!sideMenuOpen)}>
                        <h1 className="tw-m-0 tw-text-white">Profile</h1>
                        {sideMenuOpen ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
                    </div>
                    <ul className={`tw-m-[1rem_0_0_0] tw-p-0 ${sideMenuOpen ? 'tw-block' : 'tw-hidden'} md:tw-block`}>
                        {menu.map(i => (<li key={i.name} className={`tw-cursor-pointer tw-mb-2 last:tw-mb-0 tw-px-4 tw-py-2 tw-rounded tw-transition-all ${i.url === router.pathname ? 'tw-bg-white tw-bg-opacity-20' : ''} hover:tw-bg-white hover:tw-bg-opacity-20`}><Link style={{ display: 'block', color: 'white' }} href={i.url}>
                            {i.icon}
                            <span className="tw-align-middle tw-ml-2">{i.name}</span>
                        </Link></li>))}
                    </ul>
                </div>
                <div className={`tw-flex-1`}>
                    {children}
                </div>
            </div>
        </div>
    </div>
}

export default UserLayout