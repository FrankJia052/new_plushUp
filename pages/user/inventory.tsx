import UserLayout from "components/GamingWebsite/UserLayout"
import { ReactElement } from "react"
import { NextPageWithLayout } from "types/gamingwebsite"

const Inventory: NextPageWithLayout = () => {
    return (
        <div className="tw-max-w-[850px] tw-w-full tw-m-auto tw-bg-[#211E1F] tw-rounded tw-flex tw-p-4">
            <h2 className="tw-text-white">Inventory</h2>
        </div>
    )
}

Inventory.getLayout = function getLayout(page: ReactElement) {
    return (
        <UserLayout>{page}</UserLayout>
    )
}

export default Inventory