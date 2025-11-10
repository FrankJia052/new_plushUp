import { inter, lato } from "assets/fonts/custom"
import GradientText from "../common/GradientText"
import Image from "next/image"
import { gamingGradient } from "utils/color"
import Link from "next/link"
import { BlogPost } from "types/gamingwebsite"

const BlogSection = ({ list }: { list: BlogPost[] }) => {
    return (
        <div className={`tw-max-w-gaming tw-m-auto tw-px-4 tw-pt-16 md:tw-pt-24 tw-pb-8 ${inter.className}`}>
            <div className='tw-mb-8 tw-uppercase tw-text-3xl md:tw-text-5xl tw-text-center tw-text-white'>
                What's <GradientText gradientColor={gamingGradient}>Happening</GradientText>
            </div>
            <div className="tw-flex tw-flex-col md:tw-flex-row tw-gap-4">
                <Link href="/blog" className="tw-basis-[60%] tw-relative tw-flex tw-items-end tw-rounded-xl tw-overflow-hidden tw-cursor-pointer tw-text-white hover:tw-text-white tw-group">
                    <Image alt="blog" src='/img/gamingwebsite/blog.png' width={717} height={572} style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div className="tw-z-10 tw-relative tw-p-4">
                        <div className='tw-uppercase tw-text-2xl md:tw-text-4xl tw-mb-4'>Discover the <br /> <GradientText gradientColor={gamingGradient}>Virtual</GradientText> Reality <br /> Gaming </div>
                        <div className={`tw-inline-block tw-relative`}>
                            <GradientText gradientColor={gamingGradient}>See More</GradientText>
                            <div className={`tw-absolute tw-inset-x-0 tw-h-[1px] tw-origin-right tw-scale-x-0 group-hover:tw-origin-left group-hover:tw-scale-x-100 tw-transition-[transform] tw-duration-300 tw-bg-gradient-to-r  ${gamingGradient}`} />
                        </div>
                    </div>
                </Link>
                <div className="tw-basis-[40%]">
                    {list.map(i => (
                        <Link href={i.link} key={i.link} className="tw-flex tw-justify-between tw-items-stretch tw-relative tw-overflow-hidden tw-outline tw-outline-0 tw-outline-[rgba(255,255,255,0.2)] hover:tw-outline-2 tw-transition-[outline-width] tw-ease-out tw-bg-gradient-to-r tw-from-[rgba(255,255,255,0.05)]  tw-to-[rgba(255,255,255,0.5)] tw-bg-[length:150%] hover:tw-animate-gradient tw-mb-4 last:tw-mb-0 tw-rounded-xl">
                            <div className="tw-p-4 tw-basis-[70%]">
                                <h3 className={`${lato.className} tw-text-white tw-text-sm tw-line-clamp-2`}>{i.title}</h3>
                                <div className="tw-text-white tw-text-opacity-40 tw-uppercase">{i.category.replace('_', ' ')}</div>
                            </div>
                            <div className="tw-basis-[30%] tw-select-none">
                                <Image alt="blog-detail" src={i.image} width={182} height={126} style={{ height: '100%', objectFit: 'cover', clipPath: 'polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%)' }} />
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default BlogSection