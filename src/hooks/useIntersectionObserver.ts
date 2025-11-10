import { RefObject, useEffect, useState } from "react"

const useIntersectionObserver = (ref: RefObject<Element>, options?: IntersectionObserverInit) => {
    const [entry, setEntry] = useState<IntersectionObserverEntry>()

    useEffect(()=>{
        // options?: IntersectionObserverInit, callback: IntersectionObserverCallback
        const observer = new IntersectionObserver(([entry]) => {
            setEntry(entry)
        }, options)

        if (ref.current) {
            observer.observe(ref.current)
        }

        return () => observer.disconnect()
    },[ref, options])

    return entry
}

export default useIntersectionObserver