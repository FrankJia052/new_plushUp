import { motion } from "framer-motion"
import { ReactNode, Children } from "react"
import { useMediaQuery } from "@mui/material"

type Props = {
    children: ReactNode
}

const ListView = ({ children }: Props) => {
    const md = useMediaQuery('(min-width:768px)')

    return (
        <div className={`tw-flex tw-flex-row tw-gap-4 ${md ? 'tw-flex-wrap' : 'tw-flex-nowrap tw-overflow-auto tw-snap-x tw-snap-mandatory'}`}>
            {Children.map(children, child => (
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    whileHover={md ? { scale: 1.05 } : {}}
                    whileTap={md ? { scale: 0.95 } : {}}
                    style={{ flex: md ? '0 0 calc(33.33% - 0.67rem)' : '0 0 90%' }}
                    className={`${!md && 'tw-snap-start'} tw-text-white tw-border hover:tw-border-4 tw-transition-[border-width] tw-rounded-xl tw-border-white tw-border-opacity-20 tw-backdrop-blur-xl tw-bg-white tw-bg-opacity-10 tw-text-center tw-p-4`}>
                    {child}
                </motion.div>
            ))}
        </div>
    )
}

export default ListView 