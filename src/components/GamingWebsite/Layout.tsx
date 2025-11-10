import GoogleAnalytics from "components/GoogleAnalytics";
import Footer from "./Footer";
import Header from "./Header";

type Props = {
    children: React.ReactNode
    stickyDefault?: boolean
    isFullWidth?: boolean
}

export default function Layout({ children, stickyDefault, isFullWidth }: Props) {
    return (
        <>
            <Header stickyDefault={stickyDefault} isFullWidth={isFullWidth}/>
            <section>{children}</section>
            <Footer />
            <GoogleAnalytics />
        </>
    )
}