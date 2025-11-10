import Image from "next/image"
import Button from "../common/Button"
import { inter, lato } from "assets/fonts/custom"

const Info = () => {
    return (
        <div className="tw-m-auto tw-max-w-gaming tw-px-4 tw-py-16">
            <div className="tw-mb-8 md:tw-text-center tw-text-white">
                <div className={`${inter.className} tw-text-3xl tw-mb-4`}>About Us</div>
                <div className={`${lato.className} tw-text-white tw-text-opacity-50 tw-text-sm`}>Gaming Company that allows you to games virtually and win Prizes physically.</div>
            </div>
            <div className="tw-flex tw-gap-4 md:tw-gap-16 tw-flex-col-reverse md:tw-flex-row tw-items-center tw-text-white">
                <Image src='/img/gamingwebsite/nft-test.png' alt="nft" width={406} height={517} style={{userSelect: 'none', borderRadius: '12px'}}/>
                <div>
                    <div className={`${inter.className} tw-text-3xl tw-mb-4`}>Get Popular NFTs</div>
                    <div className={`${lato.className} tw-text-white tw-text-opacity-50 tw-mb-4 tw-text-sm  tw-text-justify`}>Popular NFTs, or non-fungible tokens, have taken the digital world by storm. Icons like CryptoPunks and Bored Ape Yacht Club have captured imaginations and wallets. These unique, blockchain-backed collectibles represent a new era of digital ownership. Art, music, and even virtual real estate have become hot NFT commodities. With celebrities and artists diving into this space, the NFT market shows no signs of slowing. The allure lies in ownership, scarcity, and provenance, all transparently recorded on the blockchain. As NFTs continue to evolve, they remain a captivating intersection of technology, art, and culture.</div>
                    <Button >
                        Learn more
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default Info