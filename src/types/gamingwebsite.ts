import { NextPage } from "next"
import { ReactElement, ReactNode } from "react"

export type NextPageWithLayout<P = {}, IP = P> = NextPage<P, IP> & {
    getLayout?: (page: ReactElement) => ReactNode
}

export type TabList = {
    "_id": string,
    "prizeName": string,
    "inventories": any[],
    "image": string,
    "__v": number
}[]

export type Img = {
    img: string
    width: number
    height: number
}

export type BlogPost = {
    date: string
    description: string
    image: string
    link: string
    title: string
    category: string
}

export type AllPosts = {
    [category:string]: BlogPost[]
}

export type Prizes = {
    category: String,
    prizes: Prize[]
}

export type Prize = {
    category: String,
    createdAt: String,
    description: String,
    image: String,
    inventories: any[],
    isActive: true,
    prizeName: String,
    updateAt: String | null,
    value: number | null,
    _id: String
}

export type RegisterData = {
    username: string
    email: string,
    otp: string,
    birthdate: {
      d: string
      m: string
      y: string
    },
    password: string
    confirmPassword: string
  }