'use client'

import { motion, animate, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";

type Props = {
    from: number
    to: number
    duration: number
}

export default function Counter({ from, to, duration }: Props) {
    const count = useMotionValue(from);
    const rounded = useTransform(count, Math.round);

    useEffect(() => {
        const animation = animate(count, to, { duration: duration });

        return animation.stop;
    }, []);

    return <motion.span>{rounded}</motion.span>;
}