import { motion, AnimatePresence, Variants } from "framer-motion"
import { useState } from "react"

type Props = {
    title: string
    content: string
}

const Accordion = ({ title, content }: Props) => {
    const [open, setOpen] = useState(false)

    const toggle = () => setOpen(!open)

    const variants = {
        open: {
            height: 'auto'
        },
        closed: {
            height: 0
        }
    }

    const svgVariants:Variants = {
        open_v: {
            rotate: '-90deg'
        },
        closed_v: {
            rotate: 0
        },
        open_h: {
            rotate: '-90deg',
            opacity: 0
        },
        closed_h: {
            rotate: 0,
            opacity: 1
        },
    }

    return (
        <div className="tw-overflow-hidden tw-border-b tw-border-b-white tw-border-opacity-50  tw-p-2 tw-text-white tw-text-opacity-50" onClick={() => toggle()}>
            <div className="tw-pb-2 tw-cursor-pointer tw-flex tw-justify-between tw-items-center tw-select-none">
                <div>{title}</div>
                <svg width="10" height="10" viewBox="0 0 16 16">
                    <motion.rect x="7" width="2" height="16" fill="#ffffff" animate={open ? 'open_v' : 'closed_v'} variants={svgVariants}/>
                    <motion.rect y="7" width="16" height="2" fill="#ffffff" animate={open ? 'open_h' : 'closed_h'} variants={svgVariants}/>
                </svg>
            </div>
            <AnimatePresence initial={false}>
                {open && <motion.div animate={open ? 'open' : 'closed'} exit={variants.closed} initial={variants.closed} variants={variants}>
                    <div className="tw-py-2">{content}</div>
                </motion.div>}
            </AnimatePresence>
        </div>
    )
}

export default Accordion