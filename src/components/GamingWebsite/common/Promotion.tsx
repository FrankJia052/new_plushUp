import { inter } from "assets/fonts/custom"
import { motion } from "framer-motion"
import { ReactNode } from "react"

const Promotion = ({ children }: { children: ReactNode }) => {
    return (
        <motion.div whileHover={{scale: 1.05}} whileTap={{scale: 0.95}} transition={{ type: "spring", stiffness: 400, damping: 10 }}  className={`${inter.className} tw-max-w-gaming tw-m-auto tw-px-4 tw-py-12 tw-text-center tw-text-3xl tw-text-white tw-select-none`}>
            <div style={{ backgroundImage: 'linear-gradient(214deg, #B75CFF 0%, #671AE4 100%)'}} className="tw-py-20 tw-rounded-xl tw-cursor-pointer">
                {children}
            </div>
        </motion.div>
    )
}

export default Promotion