import Layout from "components/GamingWebsite/Layout";
import Hero from "components/GamingWebsite/homepage/Hero";
import Marquee from "components/GamingWebsite/common/Marquee";
import Section1 from "components/GamingWebsite/homepage/Section1";
import Section2 from "components/GamingWebsite/homepage/Section2";
import Section3 from "components/GamingWebsite/homepage/Section3";
import Section4 from "components/GamingWebsite/homepage/Section4";
import { GetStaticProps } from "next";
import { NextPageWithLayout, Prizes } from "types/gamingwebsite";
import { ReactElement } from "react";
import { getAllNewsArticles, getPostImage } from "graphqlApi";
import moment from 'moment/moment'
// import BlogSection from "components/GamingWebsite/blog/BlogSection";
import RewardReminder from "components/GamingWebsite/homepage/RewardReminder";

type Props = {
  mainPosts: any
  prizes: Prizes[]
}

// const marquee = [
//   {
//     img: '/img/gamingwebsite/marquee1.png',
//     width: 320,
//     height: 33
//   },
//   {
//     img: '/img/gamingwebsite/marquee2.png',
//     width: 320,
//     height: 33
//   },
//   {
//     img: '/img/gamingwebsite/marquee3.png',
//     width: 320,
//     height: 33
//   },
//   {
//     img: '/img/gamingwebsite/marquee4.png',
//     width: 420,
//     height: 33
//   },
// ]

const marquee = [
  {
    img: '/img/gamingwebsite/keith/Star1.png',
    text: "action - packed",
    width: 320,
    height: 41
  },
  {
    img: '/img/gamingwebsite/keith/Star1.png',
    text: "mind - bending",
    width: 320,
    height: 41
  },
  {
    img: '/img/gamingwebsite/keith/Star1.png',
    text: "collection og games",
    width: 320,
    height: 41
  },
  {
    img: '/img/gamingwebsite/keith/Star1.png',
    text: "Game spanning",
    width: 420,
    height: 41
  },
]

const Home: NextPageWithLayout<Props> = ({ mainPosts, prizes }: Props) => {

  return (
    <div className="tw-bg-[#2D1E6B] tw-w-[100vw]">
      <div className="tw-relative">
        <Hero />
        <div className="tw-absolute tw-bottom-0 tw-translate-y-1/2 tw-w-full">
          <Marquee haveBackground list={marquee} />
        </div>
      </div>
      {/* <BlogSection list={mainPosts} /> */}
      <Section1 />
      <Section2 />
      <Marquee list={marquee}></Marquee>
      <Section3 list={prizes} />
      <Marquee list={marquee}></Marquee>
      <div className="tw-relative">
        <Section4 />
        <div className="tw-absolute tw-bottom-0 tw-translate-y-1/2">
          <Marquee haveBackground list={marquee} />
        </div>
      </div>
      <RewardReminder/>
    </div>
  )
}

Home.getLayout = function getLayout(page: ReactElement) {
  return (
    <Layout>{page}</Layout>
  )
}

export const getStaticProps = (async () => {
  const filterPosts = (posts: any) => {
    const res = posts.map((item: any) => {
      const image = getPostImage(item.node)
      const title = item.node.title
      const date = moment(item.node.dateGmt).format('L')
      const description = item.node.seo.metaDesc
      const link = `/blog/${item.node.slug}`
      const category = item.node.categories?.nodes[1]?.name || 'claclaws'
      return {
        image,
        title,
        category,
        description,
        link,
        date
      }
    })
    return res || []
  }

  const next = ''
  let articleListData = [] as any

  const POSTS_PER_PAGE = 4
  const wpData = await getAllNewsArticles(POSTS_PER_PAGE, next)

  articleListData = wpData.edges

  let mainPosts = []
  if (articleListData) {
    mainPosts = filterPosts(articleListData)
  }

  const urlProduct = 'https://wadxafb8vc.execute-api.ca-central-1.amazonaws.com/dev/v2/claclaws/public/getPrizesByCategory'
  let prizes: any = []
  await fetch(urlProduct)
    .then(data => data.json()).then(data => {
      prizes = data?.data || []
    }).catch(err => {
      prizes = []
    })

  return {
    props: { mainPosts, prizes },
    revalidate: 60
  }
}) satisfies GetStaticProps

export default Home