import GoogleAnalytics from "components/GoogleAnalytics";
import Header from "../Header";
import Footer from "../Footer";

type Props = {
    children: React.ReactNode
    stickyDefault?: boolean
    isFullWidth?: boolean
}

export default function ResetPasswordLayout({ children, stickyDefault, isFullWidth }: Props) {
    return (
        <>
            <Header stickyDefault={stickyDefault} isFullWidth={isFullWidth}/>
            <section>{children}</section>
            <GoogleAnalytics />
        </>
    )
}