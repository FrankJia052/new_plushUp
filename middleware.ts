import jwt_decode from "jwt-decode";
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
    const url = request.nextUrl.clone()

    if (request.cookies.get('authorization')?.value) {
        const jwt = request.cookies.get('authorization')?.value as string
        const decoded: { [k: string]: any } = jwt_decode(jwt)
        const role = decoded.user.roleName

        if (request.nextUrl.pathname.startsWith('/user') && role !== 'user') {
            url.pathname = '/login'
            return NextResponse.redirect(url);
        }
        // if (request.nextUrl.pathname.startsWith('/administrator') && role !== 'admin') {
        //     url.pathname = '/login'
        //     return NextResponse.redirect(url);
        // }
    } else {
        url.pathname = '/login'
        return NextResponse.redirect(url);
    }

    return NextResponse.next()
}

export const config = {
    matcher: ["/user/:path*", "/administrator/:path*"],
};