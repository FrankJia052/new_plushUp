import { Fragment, useState } from "react"
import Button from "./Button"
import Image from "next/image";
import { lato } from "assets/fonts/custom";
import ListView from "./ListView";
import { Prizes } from "types/gamingwebsite";

export default function Tab({ list }: { list: Prizes[] }) {
    const [active, setActive] = useState(0)

    return (
        <>
            <div className="mb-8 tw-flex tw-gap-2 md:tw-flex-[unset] tw-justify-start md:tw-justify-center tw-overflow-x-auto">
                {
                    list && list.map((i, idx) => (
                        <Button key={idx} clickMethod={() => setActive(idx)}>
                            {i.category}
                        </Button>)
                    )
                }
            </div>
            <ListView>
                {
                    list && list[active]?.prizes.map(i => (
                        <Fragment key={String(i.prizeName)}>
                            <div className="tw-flex tw-justify-center tw-mb-2 tw-select-none tw-aspect-square">
                                <Image src={String(i.image)} alt="nft" width={494} height={640} style={{ objectFit: 'cover', width: '100%', height: 'auto' }} />
                            </div>
                            <div className={`${lato.className} tw-text-sm tw-mb-2`}>{i.prizeName}</div>
                            <Button>
                                Live Demo
                            </Button>
                        </Fragment>
                    ))
                }
            </ListView>
        </>
    )
}