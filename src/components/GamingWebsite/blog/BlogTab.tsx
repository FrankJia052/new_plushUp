import ViewListOutlinedIcon from '@mui/icons-material/ViewListOutlined';
import ViewModuleOutlinedIcon from '@mui/icons-material/ViewModuleOutlined';
import { inter, lato } from 'assets/fonts/custom';
import { useState } from 'react';
import { AllPosts } from 'types/gamingwebsite';
import { motion } from 'framer-motion'
import { useMediaQuery } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import { gamingGradient } from 'utils/color';
import Button from '../common/Button';

type Props = {
    blogs: AllPosts
}

const BlogTab = ({ blogs }: Props) => {
    const categories = Object.keys(blogs)
    const lists = Object.values(blogs)
    const [toggleDisplay, setToggleDisplay] = useState(false)
    const [active, setActive] = useState(0)
    const [loadMore, setLoadMore] = useState(1)
    const md = useMediaQuery('(min-width:768px)')
    const perLoad = 6

    return (
        <>
            <div className='tw-mb-4 tw-bg-white tw-px-4 tw-py-2 tw-flex tw-items-center tw-justify-between'>
                <div className={`${inter.className} tw-flex tw-gap-4 tw-capitalize`}>
                    {categories.map((i, idx) => (
                        <div className='tw-group tw-relative' key={i}>
                            <h2 onClick={() => setActive(idx)} className='tw-m-0 tw-text-sm tw-cursor-pointer'>{i.replace('_', ' ')}</h2>
                            <div className={`tw-absolute tw-bottom-[-2px] tw-w-full tw-h-[2px] tw-bg-gradient-to-r ${gamingGradient} tw-origin-right ${idx === active ? 'tw-scale-x-100' : 'tw-scale-x-0 '} group-hover:tw-origin-left group-hover:tw-scale-x-100 tw-transition-[transform] tw-duration-300`} />
                        </div>
                    ))}
                </div>
                <div onClick={() => setToggleDisplay(!toggleDisplay)} className='tw-cursor-pointer tw-hidden md:tw-block'>
                    {toggleDisplay ? <ViewModuleOutlinedIcon /> : <ViewListOutlinedIcon />}
                </div>
            </div>
            <motion.div layoutRoot className={`tw-grid ${toggleDisplay || !md ? 'tw-grid-cols-1' : 'tw-grid-cols-2'} tw-gap-x-8 tw-gap-y-4 md:tw-gap-y-8`}>
                {lists[active].slice(0, loadMore * perLoad).map(i => (
                    <motion.div layout="position" key={i.link} className={`tw-group tw-cursor-pointer tw-bg-white tw-drop-shadow-md tw-rounded tw-overflow-hidden`}>
                        <Link href={i.link} className={`tw-flex ${toggleDisplay ? 'tw-flex-row' : 'tw-flex-col'}`}>
                            <div className='tw-flex-[0_0_30%] tw-relative tw-overflow-hidden'>
                                <div className='group-hover:tw-scale-110 tw-transition-[transform]'>
                                    <Image alt='blog-post' src={i.image} width={610} height={343} style={{ aspectRatio: '16/9', width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <div className='tw-absolute tw-inset-0 tw-bg-gray-800 tw-bg-opacity-0 group-hover:tw-bg-opacity-30 tw-transition-[background-color]'></div>
                            </div>
                            <div className='tw-p-4 tw-flex-[0_0_70%]'>
                                <h1 className={`${inter.className} tw-text-sm`}>{i.title}</h1>
                                <h3 className={`${lato.className} tw-text-sm tw-line-clamp-2`}>{i.description}</h3>
                                <div className={`${lato.className} tw-text-sm tw-text-gray-400`}>{i.date}</div>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </motion.div>
            {(lists[active].length > loadMore * perLoad) && <div className='tw-mt-8 tw-text-center'>
                <Button clickMethod={() => setLoadMore(prev => prev + 1)}>Load More</Button>
            </div>}
        </>
    )
}

export default BlogTab