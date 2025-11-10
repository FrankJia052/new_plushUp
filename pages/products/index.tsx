import { styled } from "@mui/system"
import Layout from "components/GamingWebsite/Layout"
import Bottom3D from "components/GamingWebsite/products/bottom3D"
import MiddleCard from "components/GamingWebsite/products/middleCard"
import TopIntro from "components/GamingWebsite/products/topIntro"
import { ReactElement } from "react"

const StyledProductsPage = styled('div')`
    min-height: 100vh;

    .takePlace {
        height: 7rem;
    }
    .line {
        height: 2px;
        background-color: red;
    }
`

const ProductsPage = () => {
    return(
        <StyledProductsPage className='tw-bg-gradient-nft tw-from-[#DD00B8] tw-to-[#2D1E6B] tw-to-[44.27%]'>
            <div className="takePlace" />
            <div className="container">
                {/* <div className="line"></div> */}
                <TopIntro/>
                {/* <div className="line"></div> */}
                <MiddleCard/>
       
                <div className="tw-border-[#7129B1] tw-border-2 md:tw-mt-[90px] tw-mt-[30px]"></div>


      <Bottom3D/>

              
    
            </div>

       

        </StyledProductsPage>
    )
}

ProductsPage.getLayout = function getLayout(page: ReactElement) {
    return (
        <Layout> {page} </Layout>
    )
}
export default ProductsPage