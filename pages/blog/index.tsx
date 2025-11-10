import { inter, lato } from 'assets/fonts/custom';
import BlogTab from 'components/GamingWebsite/blog/BlogTab';
import { getAllNewsArticlesByCategory, getAllTopNewsArticles, getPostImage } from 'graphqlApi';
import moment from 'moment';
import { GetStaticProps } from 'next';
import Image from 'next/image';
import { ReactElement } from 'react';
import { AllPosts, BlogPost } from 'types/gamingwebsite';
import StarIcon from '@mui/icons-material/Star';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper';
import Link from 'next/link';
import Layout from 'components/GamingWebsite/Layout';

interface PageProps {
  allBlogs: AllPosts;
  topMainPosts: BlogPost[];
}

const Blog = ({ allBlogs, topMainPosts }: PageProps) => {
  // 兜底
  const topBlogList = allBlogs?.top_blog ?? [];
  const top = topBlogList[0];

  return (
    <div className="tw-bg-[#F1F2F3]">
      <div className="tw-max-w-gaming tw-m-auto tw-p-4">
        <div className="tw-h-20" />

        {/* 顶部 Featured 区 */}
        {top ? (
          <div className="tw-mb-6 tw-flex tw-flex-col md:tw-flex-row tw-gap-8 [&>*]:tw-flex-1 tw-items-center">
            <div className="tw-rounded tw-overflow-hidden">
              <Image src={top.image} alt="featured" width={986} height={500} />
            </div>
            <div>
              <h3 className={`${inter.className} tw-text-[#EC29FC] tw-text-xs tw-capitalize`}>
                {(top.category ?? 'default').replace('_', ' ')}
              </h3>
              <h1 className={`${inter.className} tw-text-3xl`}>
                <Link style={{ color: 'black' }} href={top.link}>
                  {top.title}
                </Link>
              </h1>
              <h2 className={`${lato.className} tw-text-sm tw-line-clamp-2`}>{top.description}</h2>
              <span className={`${lato.className} tw-text-xs tw-text-gray-400`}>{top.date}</span>
            </div>
          </div>
        ) : (
          // 简单占位，避免导出时报错
          <div className="tw-mb-6 tw-rounded tw-bg-white tw-p-6 tw-text-gray-500">
            No featured posts yet.
          </div>
        )}

        {/* 标签页区（自行在 BlogTab 内部也加空数组兜底） */}
        <BlogTab blogs={{
          Think: allBlogs?.Think ?? [],
          NFT: allBlogs?.NFT ?? [],
          top_blog: topBlogList
        }} />

        <div className="tw-my-4 tw-flex tw-items-center tw-gap-2">
          <h3 className={`${inter.className} tw-text-base tw-capitalize tw-m-0`}>Editor's Pick</h3>
          <StarIcon />
        </div>

        {Array.isArray(topMainPosts) && topMainPosts.length > 0 ? (
          <Swiper
            pagination={{
              dynamicBullets: true,
              clickable: true,
              renderBullet: (index, classname) =>
                `<span style="background-color: #EC29FC" class="${classname}"></span>`,
            }}
            loop
            slidesPerView={1}
            breakpoints={{ 768: { slidesPerView: 2 } }}
            spaceBetween={40}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            modules={[Pagination, Autoplay]}
            className="editors-pick-swiper"
          >
            {topMainPosts.map((i) => (
              <SwiperSlide key={i.link}>
                <Link href={i.link} className="tw-mb-8 md:tw-mb-12 tw-flex tw-flex-col md:tw-flex-row tw-items-center">
                  <div className="tw-flex-[0_0_40%] tw-rounded tw-overflow-hidden tw-w-full">
                    <Image
                      src={i.image}
                      alt="featured"
                      width={986}
                      height={500}
                      style={{ width: '100%', height: 'auto', objectFit: 'cover', aspectRatio: '16/9' }}
                    />
                  </div>
                  <div className="tw-flex-[0_0_60%] tw-px-0 md:tw-px-4 tw-py-4 tw-w-full">
                    <h1 className={`${inter.className} tw-text-base`}>{i.title}</h1>
                    <h2 className={`${lato.className} tw-text-sm tw-line-clamp-2 tw-m-0`}>{i.description}</h2>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <div className="tw-rounded tw-bg-white tw-p-6 tw-text-gray-500">No editor picks yet.</div>
        )}
      </div>
    </div>
  );
};

Blog.getLayout = function getLayout(page: ReactElement) {
  return <Layout stickyDefault>{page}</Layout>;
};

export default Blog;

export const getStaticProps = async () => {
  const POSTS_PER_PAGE = 100; // 不建议 99999，避免慢/超时
  const categoryType = ['Think', 'NFT', 'top_blog'] as const;

  const safeFilterPosts = (posts: any): BlogPost[] => {
    if (!Array.isArray(posts)) return [];
    return posts.map((item: any) => {
      const n = item?.node ?? {};
      const image = getPostImage(n);
      const title = n.title ?? '';
      const date = n.dateGmt ? moment(n.dateGmt).format('L') : '';
      const description = n?.seo?.metaDesc ?? '';
      const link = n.slug ? `/blog/${n.slug}` : '#';
      const category = n?.categories?.nodes?.[1]?.name ?? 'default';
      return { image, title, category, description, link, date };
    });
  };

  const allBlogs: Record<string, BlogPost[]> = { Think: [], NFT: [], top_blog: [] };

  // 逐类请求，失败不崩
  for (const cat of categoryType) {
    try {
      const wpData = await getAllNewsArticlesByCategory(POSTS_PER_PAGE, '', cat);
      const mainPosts = safeFilterPosts(wpData?.edges);
      allBlogs[cat] = mainPosts;
    } catch {
      allBlogs[cat] = [];
    }
  }

  // Editor's Pick
  let topMainPosts: BlogPost[] = [];
  try {
    const topWpData = await getAllTopNewsArticles(POSTS_PER_PAGE, '');
    topMainPosts = safeFilterPosts(topWpData?.edges);
  } catch {
    topMainPosts = [];
  }

  return {
    props: { allBlogs, topMainPosts },
    revalidate: 60, // 合理的 ISR
  };
};
