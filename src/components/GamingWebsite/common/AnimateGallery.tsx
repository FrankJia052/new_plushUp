"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Img } from "types/gamingwebsite"

type Props = {
    images: Img[]
}

const AnimateGallery = ({ images }: Props) => {
    const variants = {
        show: {
            transition: {
                staggerChildren: 0.2,
                delayChildren: 1.5,
                // type: 'spring',
                // damping: 10,
                // stiffness: 400
            }
        },
        hidden: {
            transition: {
                staggerChildren: 0.2
            }
        }
    }

    const itemVariants = {
        show: {
            y: 0,
            opacity: 1
        },
        hidden: {
            y: 50,
            opacity: 0,
        }
        // hover: {
        //     scale: 1.05
        // },
        // tap: {
        //     scale: 0.95
        // }
    }
    return (
        <motion.div className="tw-columns-3 tw-gap-x-2" variants={variants} animate='show' initial='hidden'>
            {images.map((i, idx) => (
                <motion.div key={idx} variants={itemVariants} whileHover={{scale: 1.05, transition:{damping: 10, stiffness: 400, type: 'spring'}}} whileTap={{scale: 0.95, transition:{damping: 10, stiffness: 400, type: 'spring'}}}>
                    <Image src={i.img} alt="nft-hero" width={i.width} height={i.height} style={{ userSelect: 'none', overflow: 'hidden', borderRadius: '12px', flex: '32%', marginBottom: '0.5rem' }} />
                </motion.div>
            ))}
            
        </motion.div>
    )
}

export default AnimateGallery