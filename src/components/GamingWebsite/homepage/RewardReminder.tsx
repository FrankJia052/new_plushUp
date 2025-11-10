import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import useIntersectionObserver from "hooks/useIntersectionObserver";
import Link from "next/link"
import { useRef } from "react";

const wrap = (min: number, max: number, v: number) => {
    const rangeSize = max - min;
    return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

const RewardReminder = () => {
    const observerRef = useRef(null)
    const entry = useIntersectionObserver(observerRef)
    const base = useMotionValue(0)
    const ref = useRef<HTMLDivElement | null>(null)
    const { scrollYProgress } = useScroll();
    const scrollVelocity = useVelocity(scrollYProgress);
    const smoothVelocity = useSpring(scrollVelocity, {
        damping: 60,
        stiffness: 400
    });

    const rotateFactor = useTransform(base, [0, 1000], [-360, 360], { clamp: true });

    useAnimationFrame((t) => {
        if (ref.current) {
            ref.current.style.transform = `rotate(${wrap(0, 360, t * 0.05 * (1 + smoothVelocity.get() / 2))}deg)`
        }
    })

    return (
        <>
            <div ref={observerRef} className={`tw-absolute tw-top-0 tw-left-0 tw-right-0 tw-h-16 -tw-z-10`} />
            {!entry?.isIntersecting && <motion.div ref={ref} className={`tw-fixed tw-bottom-0 tw-right-0 tw-z-20`} style={{ rotate: rotateFactor }}>
                <Link href='/daily-reward'>
                    <svg xmlns="http://www.w3.org/2000/svg" xmlLang="en"
                        xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 250  250" width={250} height={250}>
                        <style>
                            {`text {
                        font-family: Inter, sans-serif;
                        font-weight: bold;
                        fill: white;
                        }`}
                        </style>
                        <defs>
                            <path id="textcircle"
                                d="M125,200 a75,75 0 0,1 0,-150a75,75 0 0,1 0,150Z" />
                        </defs>
                        <text>
                            <textPath xlinkHref="#textcircle" textLength="471">CLAIM YOUR DAILY & EXTRA REWARD ! &#160;</textPath>
                        </text>
                    </svg>
                </Link>
            </motion.div>}
        </>
    )
}

export default RewardReminder