import { CSSProperties, ReactElement, useEffect, useState } from "react"
import UserLayout from "components/GamingWebsite/UserLayout"
import { NextPageWithLayout } from "types/gamingwebsite"
import { inter } from "assets/fonts/custom"
import { useCookies } from "react-cookie"
import jwt_decode from "jwt-decode";
import { Avatar } from "@mui/material"

type DisplayProps = {
    type: 'text' | 'number' | 'email' | 'password'
    label: string
    value: string | number
    name: string
    style?: CSSProperties
}

const InfoDisplay = ({ type, label, value, name, style }: DisplayProps) => {
    return (
        <div className="tw-p-4 tw-border-2 tw-border-white tw-border-opacity-50 tw-rounded" style={style}>
            <label htmlFor={name} className="tw-block tw-text-white tw-text-opacity-50 tw-text-xs">{label}</label>
            <input type={type} id={name} value={value} name={name} disabled className={`tw-bg-[transparent] tw-w-full tw-text-sm/relaxed ${inter.className}`} />
        </div>
    )
}

const User: NextPageWithLayout = () => {
    const [cookies] = useCookies(['authorization'])
    const [decoded, setDecoded] = useState<{ [k: string]: any }>({})

    useEffect(() => {
        if (cookies.authorization) {
            setDecoded(jwt_decode(cookies.authorization))
        }
    }, [])

    return (
        <>
            <div className="tw-max-w-[1100px] tw-m-auto tw-bg-[#211E1F] tw-rounded tw-flex tw-flex-col md:tw-flex-row tw-overflow-hidden tw-mb-6">
                <div className="tw-basis-1/3 tw-px-6 md:tw-px-8 tw-py-8">
                    <h2 className={`tw-text-white tw-mb-2 ${inter.className}`}>Personal Information</h2>
                    <div className="tw-text-xs">This information is private and will not be shared with other players.</div>
                </div>
                <div className="tw-basis-2/3 tw-px-6 md:tw-px-8 tw-py-8 tw-bg-[#333131]">
                    <div className="tw-flex tw-gap-4 tw-items-center tw-mb-8">
                        <Avatar src={decoded?.user?.image} sx={{ width: 60, height: 60 }} />
                        <div>
                            <h1 className={`tw-m-0 tw-text-white ${inter.className}`}>{decoded?.user?.userName}</h1>
                            <div className="tw-text-sm tw-break-all"><span>User ID: </span><span>{decoded?.user?._id}</span></div>
                        </div>
                    </div>
                    <div>
                        <InfoDisplay label="EMAIL ADDRESS" name="email" type="email" value={decoded?.user?.email || ''} style={{ marginBottom: '1rem' }} />
                        <InfoDisplay label="DATE OF BIRTH" name="dob" type="text" value={decoded?.user?.birth || ''} />
                    </div>
                </div>
            </div>
            <div className="tw-max-w-[1100px] tw-m-auto tw-bg-[#211E1F] tw-rounded tw-flex tw-flex-col md:tw-flex-row tw-overflow-hidden tw-mb-6">
                <div className="tw-basis-1/3 tw-px-6 md:tw-px-8 tw-py-8">
                    <h2 className={`tw-text-white tw-mb-2 ${inter.className}`}>Connected Account</h2>
                    <div className="tw-text-xs">If connected, these accounts can access some of the data that you provide to Claclaws.</div>
                </div>
                <div className="tw-basis-2/3 tw-px-6 md:tw-px-8 tw-py-8 tw-bg-[#333131]">
                    <h1 className={`tw-m-0 tw-text-white ${inter.className}`}>Coming Soon...</h1>
                </div>
            </div>
            <div className="tw-max-w-[1100px] tw-m-auto tw-bg-[#211E1F] tw-rounded tw-flex tw-flex-col md:tw-flex-row tw-overflow-hidden">
                <div className="tw-basis-1/3 tw-px-6 md:tw-px-8 tw-py-8">
                    <h2 className={`tw-text-white tw-mb-2 ${inter.className}`}>Communication Preferences</h2>
                </div>
                <div className="tw-basis-2/3 tw-px-6 md:tw-px-8 tw-py-8 tw-bg-[#333131]">
                    <h1 className={`tw-m-0 tw-text-white ${inter.className}`}>Coming Soon...</h1>
                </div>
            </div>
        </>
    )
}

User.getLayout = function getLayout(page: ReactElement) {
    return (
        <UserLayout>{page}</UserLayout>
    )
}

export default User