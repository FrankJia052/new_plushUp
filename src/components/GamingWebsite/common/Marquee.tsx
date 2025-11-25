import { keyframes } from "@emotion/react"
import styled from "@emotion/styled";
import Image from "next/image"
import { useEffect } from "react";

const scrollKeyframes = keyframes`
    0% {
        transform: translateX(130%)
    }
    100% {
        transform: translateX(-100%)
    }
`

const scrollKeyframes2 = keyframes`
    0% {
        transform: translateX(0%)
    }
    100% {
        transform: translateX(-230%)
    }
`

const ScrollingItem = styled.div`
    display: inline-block;
    white-space: nowrap;
    display: flex;

    span {
        margin-right: 2rem;
    }

    .image {
        margin-right: 0.5rem;
    }

`

const Container = styled.div`
  width: 100vw;

  &:hover {
    .scrollingText {
        animation-play-state: paused !important;
    }
  }

  .scrollingText {
    display: flex;
    white-space: nowrap;
    animation: ${scrollKeyframes} 20s linear infinite;
    
    position: relative;
    gap: 1.5rem;  
  
    &.behindAnimation {
        margin-left: 15vw;
        animation: ${scrollKeyframes2} 20s 11s linear infinite;
    }
  }
`;

type Props = {
    list: {
        img: string
        width: number,
        text: string,
        height: number
    }[]
    haveBackground?: boolean
}

export default function Marquee({ list, haveBackground }: Props) {
    return (
        <Container className={`${haveBackground ? 'tw-bg-white tw-bg-opacity-10 tw-border-y tw-border-white tw-border-opacity-50 tw-backdrop-blur-xl' : null} tw-py-4  tw-flex tw-overflow-hidden tw-gap-4 tw-select-none`}>
            <div className="scrollingText">
                {list.map((i, idx) => (
                    <>
                        <ScrollingItem key={idx}>                            
                            <Image key={idx} src={i.img} alt={`marquee-${idx}`} width={44.45} height={44.45} className="image"/>
                            <span className="tw-text-[37.039px] tw-font-[700] tw-uppercase tw-text-white tw-leading-[55px] tw-tracking-[1.482px] tw-h-[44.4px]">{i.text}</span>
                        </ScrollingItem>
                    </>
                ))}
            </div>
            <div className="scrollingText behindAnimation">
                {list.map((i, idx) => (
                    <>
                        <ScrollingItem key={idx}>                            
                            <Image key={idx} src={i.img} alt={`marquee-${idx}`} width={44.45} height={44.45} className="image"/>
                            <span className="tw-text-[37.039px] tw-font-[700] tw-uppercase tw-text-white tw-leading-[55px] tw-tracking-[1.482px] tw-h-[44.4px]">{i.text}</span>
                        </ScrollingItem>
                    </>
                ))}
            </div>
        </Container>
    )
}


// export default function Marquee({ list, haveBackground }: Props) {
//     return (
//         <div className={`${haveBackground ? 'tw-bg-white tw-bg-opacity-10 tw-border-y tw-border-white tw-border-opacity-50 tw-backdrop-blur-xl' : null} tw-py-4  tw-flex tw-overflow-hidden tw-gap-4 tw-select-none`}>
//             <div className="tw-flex tw-min-w-full tw-justify-around tw-grow-0 tw-shrink-0 tw-basis-auto tw-gap-0 tw-animat-marquee">
                // {list.map((i, idx) => (
                    // <>
                    //     <Image key={idx} src={i.img} alt={`marquee-${idx}`} width={44.45} height={44.45} />
                    //     <span className="tw-text-[37.039px] tw-font-[700] tw-uppercase tw-text-white tw-leading-[55px] tw-tracking-[1.482px] tw-h-[44.4px]">{i.text}</span>
                    // </>
                // ))}
//             </div>
//             <div className="tw-flex tw-min-w-full tw-justify-around tw-grow-0 tw-shrink-0 tw-basis-auto tw-gap-0 tw-animae-marquee">
//                 {list.map((i, idx) => (
//                     <>
//                         <Image key={idx} src={i.img} alt={`marquee-${idx}`} width={44.45} height={44.45} />
//                         <span className="tw-text-[37.039px] tw-font-[700] tw-uppercase tw-text-white tw-leading-[55px] tw-tracking-[1.482px] tw-h-[44.4px]">{i.text}</span>
//                     </>
//                 ))}
//             </div>
//         </div>
//     )
// }