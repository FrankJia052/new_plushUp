import { inter, interContent } from "assets/fonts/custom"
import Layout from "components/GamingWebsite/Layout"
import { Fragment, ReactElement, useMemo, useState } from "react"
import type { InferGetServerSidePropsType, GetServerSideProps } from 'next'
import axios from "axios"
import jwt_decode from "jwt-decode";
// import ArrowCircleDownIcon from '@mui/icons-material/ArrowCircleDown';
// import ArrowCircleUpIcon from '@mui/icons-material/ArrowCircleUp';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import Image from "next/image"
import { Backdrop, CircularProgress, Modal, useMediaQuery } from '@mui/material'
// import { Box } from '@mui/system';
import { Box } from '@mui/material';
import useDecodeJwt from "hooks/useDecodeJwt"
import { useRouter } from "next/router"
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

type CardProps = {
    i: { [k: string]: any }
    idx: number
}

const DailyReward = ({ daily, dailyClaimed, extra, extraClaimed }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
    const router = useRouter()
    const decoded = useDecodeJwt()
    // const [toggle, setToggle] = useState(false)
    // const list = toggle ? daily.slice(0) : daily.slice(0, 14)
    const claimedDailyList = dailyClaimed.map(i => i.dailyRewardId._id)
    const claimedExtraList = extraClaimed.map(i => i.extraRewardId._id)
    const [modalToggle, setModalToggle] = useState(false)
    const [modalToken, setModalToken] = useState(0)
    const [msg, setMsg] = useState('')
    const [loading, setLoading] = useState(false)

    const dateObj = new Date()
    const td = dateObj.getTime()
    const fd = new Date(dateObj.getFullYear(), dateObj.getMonth(), 1).getTime()
    const pastDays = Math.floor((td - fd) / (1000 * 3600 * 24))
    const today = new Date().toLocaleDateString('en-CA', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    })

    const sm = useMediaQuery('(min-width: 425px)')

    const missedClaim = () => {
        const claimedDates = dailyClaimed.map(i => `${i.dailyRewardId.month}${i.dailyRewardId.day}`)

        if (claimedDates.includes(`${dateObj.getMonth() + 1}${dateObj.getDate()}`)) {
            return pastDays - claimedDailyList.length + 1
        }

        return pastDays - claimedDailyList.length
    }

    const collectReward = (id: string, token: number) => {
        if (Object.keys(decoded).length > 0) {
            setLoading(true)
            axios.post(`${process.env.NEXT_PUBLIC_DOMAIN}/user/userDailyReward/claim`, { "userId": decoded.user._id, "dailyRewardId": id }).then(res => {
                if (res.status === 200) {
                    setLoading(false)
                    setModalToken(token)
                    setModalToggle(true)
                }
            }).catch(err => {
                setMsg(err.response.data.msg)
                setLoading(false)
            })
        } else {
            setMsg('Please login to claim daily reward.')
        }
    }

    const onModalClose = () => {
        setModalToggle(false)
        router.reload()
    }

    const invalidCollect = () => {
        if (Object.keys(decoded).length > 0) {
            setMsg('You can only claim the daily reward for today. Please come back tomorrow for a new reward.')
        } else {
            setMsg('Please login to claim daily reward.')
        }
    }

    const collectExtra = (id: string, token: number) => {
        if (Object.keys(decoded).length > 0) {
            setLoading(true)
            axios.post(`${process.env.NEXT_PUBLIC_DOMAIN}/user/userExtraReward/claim`, { "userId": decoded.user._id, "extraRewardId": id }).then(res => {
                if (res.status === 200) {
                    setLoading(false)
                    setModalToken(token)
                    setModalToggle(true)
                }
            }).catch(err => {
                setMsg(err.response.data.msg)
                setLoading(false)
            })
        } else {
            setMsg('Please login to claim extra reward.')
        }
    }

     /* eslint-disable react/display-name */
    const RewardCard = useMemo(() => ({ i, idx }: CardProps) => {
        const date = `${i.year}-${i.month.toString().length === 1 ? `0${i.month}` : i.month}-${i.day.toString().length === 1 ? `0${i.day}` : i.day}`

        return (
            <div key={i._id} className={`${date < today ? 'tw-bg-[#3C0E53] tw-border-[#AD7AE2]' : 'tw-bg-[#6E1BBA] tw-border-[#CBBAF4]'} tw-border-2 tw-rounded  tw-px-4 tw-py-2 ${date === today ? 'tw-animate-pulsate tw-cursor-pointer' : 'tw-animate-none'}`} onClick={() => date === today ? collectReward(i._id, i.token) : invalidCollect()}>
                <Image alt="daily reward" src='/img/gamingwebsite/daily-reward.svg' width={71} height={71} style={{ display: 'block', margin: 'auto', userSelect: 'none' }} />
                <div className="tw-text-sm/loose">x{i.token}</div>
                <div className={`${claimedDailyList.includes(i._id) ? 'tw-bg-white tw-text-[#8700CA]' : 'tw-bg-gradient-daily-reward'} tw-px-2 tw-py-1 tw-rounded-full tw-text-xs`}>
                    <span className="tw-align-middle tw-mr-1">Day {idx + 1}</span>
                    {claimedDailyList.includes(i._id) && <CheckCircleIcon sx={{ width: 14, height: 14 }} />}
                </div>
            </div>
        )
    }, [])

    return (
        <div style={{ background: 'linear-gradient(143deg, #2606A6 -0.6%, #9A0AB1 32.2%, #FF003D 90.38%)' }}>
            <div className={`tw-pt-32 tw-px-4 tw-pb-12 tw-max-w-gaming tw-m-auto tw-text-center tw-text-white ${interContent.className}`}>
                <div className={`tw-mb-6 tw-inline-block tw-px-8 tw-py-4 tw-rounded tw-bg-white tw-bg-opacity-25 tw-text-3xl tw-border-2 tw-border-white tw-border-opacity-80 ${inter.className}`}>
                    <div className="tw-flex tw-items-center tw-gap-4">
                        <h1 className="tw-m-0 tw-text-white">Daily Check-In</h1>
                        <Image alt="daily reward logo" src={'/img/gamingwebsite/daily-reward.png'} width={60} height={60} />
                    </div>
                </div>
                <div className="tw-border-2 tw-border-white tw-rounded tw-border-opacity-80">
                    <div className="tw-border-b-2 tw-border-white tw-border-opacity-80">
                        <div className="tw-px-4 tw-py-8 tw-flex tw-gap-4 tw-flex-col md:tw-flex-row tw-justify-center tw-text-left">
                            <div className="tw-flex tw-gap-4 tw-items-center">
                                <Image alt="trophy" src={'/img/gamingwebsite/trophy.svg'} width={69} height={64} />
                                <div className="tw-text-lg md:tw-w-[300px]">Receive <b className="tw-text-[#FF0]">extra rewards</b> for accumulated check in!</div>
                            </div>
                            {/* flex wrap */}
                            <div className="tw-flex tw-flex-wrap tw-justify-center tw-items-center tw-gap-4 tw-text-center">{extra.map((i, idx) => (<Fragment key={i._id}>
                                <div className="tw-cursor-pointer" onClick={() => dailyClaimed.length >= i.daysForRewards ? collectExtra(i._id, i.token) : invalidCollect()}>
                                    <Image alt="daily reward" src='/img/gamingwebsite/daily-reward.svg' width={71} height={71} style={{ display: 'block', margin: 'auto', userSelect: 'none' }} />
                                    <div className="tw-text-sm/loose">x{i.token}</div>
                                    <div className={`${claimedExtraList.includes(i._id) ? 'tw-bg-white tw-text-[#8700CA]' : 'tw-bg-[#52029B] tw-border tw-border-white'} tw-px-2 tw-py-1 tw-rounded-full tw-text-xs`}>
                                        <span className="tw-align-middle tw-mr-1">{i.daysForRewards} Days</span>
                                        {claimedExtraList.includes(i._id) && <CheckCircleIcon sx={{ width: 14, height: 14 }} />}
                                    </div>
                                </div>
                                {idx !== extra.length - 1 && <ArrowForwardIcon />}
                            </Fragment>))}
                            </div>
                        </div>
                    </div>
                    <div className="tw-px-4 tw-py-8 tw-text-center">
                        <div className="tw-mb-2 tw-flex tw-justify-between tw-flex-col md:tw-flex-row tw-text-left">
                            <div>
                                <div className="tw-text-lg tw-mb-2">Checked in <span className="tw-text-[#FF0] tw-text-2xl tw-font-bold">{dailyClaimed.length}</span> day(s) this month</div>
                                <ul className="tw-list-disc tw-pl-4 tw-text-xs"><li>Daily check-ins reset based on the EST-4 timezone</li></ul>
                            </div>
                            <div className="tw-text-lg">Missed check-in for <span className="tw-text-2xl tw-font-bold">{missedClaim()}</span> day(s)</div>
                        </div>
                        {msg && <div className={`tw-pb-4 tw-text-left tw-text-lg tw-text-[#FF0]`}>{msg}</div>}
                        <div className="tw-grid tw-grid-cols-2 md:tw-grid-cols-7 tw-gap-x-4 tw-gap-y-4">
                            {daily.map((i, idx) => <RewardCard key={i._id} i={i} idx={idx} />)}
                        </div>
                        {/* <div className='tw-inline-block tw-mt-4 tw-cursor-pointer' onClick={() => setToggle(!toggle)}>{toggle ? <ArrowCircleUpIcon /> : <ArrowCircleDownIcon />}</div> */}
                    </div>
                </div>
            </div>
            <Modal open={modalToggle} onClose={onModalClose} disableScrollLock>
                <Box component="div"
                 sx={{
                    position: 'fixed',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: sm ? 650 : 350,
                    bgcolor: 'black',
                    border: '2px solid #CBBAF4',
                    boxShadow: 24,
                    p: 4,
                    textAlign: 'center'
                }}>
                    <div className={`tw-text-2xl/loose ${inter.className} tw-text-white`}>Congratulations!<br />You got</div>
                    <div className={`tw-text-2xl/loose ${inter.className} tw-text-[#FF0] tw-flex tw-gap-4 tw-justify-center tw-my-6`}>
                        <Image alt="daily reward" src='/img/gamingwebsite/daily-reward.svg' width={71} height={71} style={{ userSelect: 'none' }} />
                        <p className="tw-m-0">x {modalToken}</p>
                    </div>
                    <div className={`tw-text-2xl/loose ${inter.className} tw-text-white`}>Today!</div>
                </Box>
            </Modal>
            <Backdrop
                sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
                open={loading}
            >
                <CircularProgress sx={{ color: '#c675fe' }} />
            </Backdrop>
        </div >
    )
}

DailyReward.getLayout = function getLayout(page: ReactElement) {
    return (
        <Layout>{page}</Layout>
    )
}

export const getServerSideProps = (async (context) => {
    context.res.setHeader(
        'Cache-Control',
        'public, s-maxage=60, stale-while-revalidate=59'
    )

    const dailyReq = axios.get(`${process.env.NEXT_PUBLIC_PRO_DOMAIN}/public/dailyReward/list`)
    const extraReq = axios.get(`${process.env.NEXT_PUBLIC_PRO_DOMAIN}/public/extraReward/list`)

    const [dailyRes, extraRes] = await Promise.all([dailyReq, extraReq])
    const daily: { [k: string]: any }[] = await dailyRes.data.data
    const extra: { [k: string]: any }[] = await extraRes.data.data
    const dailyClaimed: { [k: string]: any }[] = []
    const extraClaimed: { [k: string]: any }[] = []

    if (context.req.cookies['authorization']) {
        const decoded: { [key: string]: any } = jwt_decode(context.req.cookies['authorization'])

        const dailyClaimedReq = axios.get(`${process.env.NEXT_PUBLIC_PRO_DOMAIN}/user/userDailyReward/${decoded.user._id}`)
        const extraClaimedReq = axios.get(`${process.env.NEXT_PUBLIC_PRO_DOMAIN}/user/userExtraReward/${decoded.user._id}`)
        const [dailyClaimedRes, extraClaimedRes] = await Promise.all([dailyClaimedReq, extraClaimedReq])

        const dailyClaimed: { [k: string]: any }[] = await dailyClaimedRes.data.data
        const extraClaimed: { [k: string]: any }[] = await extraClaimedRes.data.data

        return { props: { daily, dailyClaimed, extra, extraClaimed } }
    }

    return { props: { daily, dailyClaimed, extra, extraClaimed } }
}) satisfies GetServerSideProps<{
    daily: { [k: string]: any }[]
    dailyClaimed: { [k: string]: any }[]
    extra: { [k: string]: any }[]
    extraClaimed: { [k: string]: any }[]
}>

DailyReward.displayName = 'DailyReward'

export default DailyReward