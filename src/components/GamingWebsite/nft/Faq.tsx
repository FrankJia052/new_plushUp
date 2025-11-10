import { useMediaQuery } from "@mui/material"
import Accordion from "../common/Accordion"
import { inter, lato } from "assets/fonts/custom"

const Faq = () => {
    const list = [
        {
            question: 'How can I win NFT prizes in your claw claw game?',
            answer: ' Win NFTs by mastering the claw claw game and grabbing exclusive digital collectibles.'
        },
        {
            question: 'Are the NFT prizes tradable on other platforms?',
            answer: 'Yes, our NFT prizes are tradeable on compatible blockchain marketplaces.'
        },
        {
            question: "What's the rarity level of NFTs in your game?",
            answer: 'We offer various rarity levels, from common to ultra-rare, making every win exciting.'
        },
        {
            question: 'How can I access the claw claw game?',
            answer: 'You can access our game through our website or Quest Store.'
        },
    ]
    const md = useMediaQuery('(min-width: 768px)')
    
    return (
        <div className="tw-m-auto tw-max-w-gaming tw-px-4 tw-py-8">
            <div className="tw-mb-8 md:tw-text-center tw-text-white">
                <div className={`${inter.className} tw-text-3xl tw-mb-4`}>Frequently Asked Questions</div>
                <div className={`${lato.className} tw-text-white tw-text-opacity-50 tw-text-sm tw-my-3`}>Below you'll find answers to the questions we get asked the most about game and Nfts</div>
            </div>
            <div className={`${lato.className} tw-flex tw-flex-wrap tw-gap-4 tw-text-white tw-text-sm`}>
                {list.map(i => (
                    <div key={i.question} style={{flexBasis: md ? 'calc(50% - 0.5rem)': '100%'}}>
                        <Accordion title={i.question} content={i.answer}/>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Faq