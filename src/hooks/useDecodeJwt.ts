import { useCookies } from "react-cookie"
import jwt_decode from "jwt-decode";
import { useMemo } from "react";

const useDecodeJwt: () => { [k: string]: any } = () => {
    const [cookies] = useCookies(['authorization'])

    return useMemo(() => {
        if (cookies.authorization) {
            return jwt_decode(cookies.authorization)
        }
        return {}
    }, [cookies.authorization])
}

export default useDecodeJwt