import { Avatar } from '@mui/material';
import { inter, lato } from 'assets/fonts/custom';
import Layout from 'components/GamingWebsite/Layout';
import {
  getAllNewsArticles,
  getPostAuthor,
  getPostAuthorAvatar,
  getPostBySlug,
  getPostDescription,
  getPostImage
} from 'graphqlApi';
import moment from 'moment';
import Image from 'next/image';
import { ReactElement } from 'react';
import { gamingGradient } from 'utils/color';

interface NewsArticleProps {
  post: {
    author: string;
    authorAvatar: string;
    content: string;
    dateTime: string;
    description: string;
    image: string;
    title: string;
  };
  slugsAndTitles: {
    paths: Array<{ params: { slug: string; title: string } }>;
    fallback: string;
  };
}

const BlogArticle = ({ post, slugsAndTitles }: NewsArticleProps) => {
  console.log(`post--->`, post);
  console.log(`slugsAndTitles--->`, slugsAndTitles);
  return (
    <div className="tw-bg-[#F7F4F4]">
      {/* <div className="tw-h-20" /> */}
      <div className={`tw-absolute tw-top-0 tw-w-full tw-h-[410px] tw-bg-gradient-to-r ${gamingGradient}`} />
      <div className="tw-relative tw-z-10 tw-max-w-[1440px] tw-m-auto tw-pt-28 md:tw-pt-32">
        <h1 className={`tw-px-4 ${inter.className} tw-text-2xl md:tw-text-4xl tw-mb-8 tw-text-white tw-text-center`}>
          {post.title}
        </h1>
        <Image src={post.image} alt="blog-hero" width={1440} height={810} />
        <div className="tw-max-w-[950px] tw-m-auto tw-px-4 tw-py-8 ">
          <div className={`${lato.className} tw-mb-4`}>
            <span className="tw-text-black">{moment(post.dateTime).format('L')} | </span>
            <span>By {post.author}</span>
          </div>
          <div
            className={`tw-text-sm/loose tw-text-black ${lato.className}`}
            dangerouslySetInnerHTML={{ __html: post.content || '' }}
          />
          <hr className="tw-my-4" />
          <div className="tw-flex tw-gap-4 tw-items-center">
            <Avatar
              src={post.authorAvatar}
              sx={(theme: any) => ({
                width: 50,
                height: 50,
                [theme.breakpoints.up(768)]: {
                  width: 80,
                  height: 80
                }
              })}
            />
            <div>
              <div>Author</div>
              <h2 className={`tw-text-sm/loose tw-text-black ${inter.className} tw-m-0`}>{post.author}</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

BlogArticle.getLayout = function getLayout(page: ReactElement) {
  return <Layout stickyDefault>{page}</Layout>;
};

export default BlogArticle;

type WPData = {
  edges?: { node: { title: string; slug: string } }[];
  pageInfo?: { hasNextPage?: boolean; endCursor?: string };
};

export const getStaticPaths = async () => {
  // 最多翻几页，避免意外的无限循环（比如 pageInfo 异常）
  const POSTS_PER_PAGE = 8;
  const MAX_PAGES = 50;

  let next: string | undefined = undefined;
  let pagesFetched = 0;
  let articleListData: any[] = [];

  try {
    while (pagesFetched < MAX_PAGES) {
      const wpData: WPData = await getAllNewsArticles(POSTS_PER_PAGE, next);

      const edges = Array.isArray(wpData?.edges) ? wpData.edges : [];
      if (edges.length === 0) break;

      articleListData.push(...edges);

      const hasNext = !!wpData?.pageInfo?.hasNextPage;
      next = wpData?.pageInfo?.endCursor;
      pagesFetched++;

      if (!hasNext || !next) break;
    }
  } catch (e) {
    // 网络失败（比如 ENOTFOUND）时，直接返回空 paths，交给 fallback 运行
    return { paths: [], fallback: 'blocking' };
  }

  // 提取 slug
  const slugs = articleListData
    .map((node: any) => ({
      slug: node?.node?.slug,
      title: node?.node?.title
    }))
    .filter((x) => !!x.slug);

  // 只取前 5 个，避免 slice(0, slugs.length-1) 这种易错写法
  const limited = slugs.slice(0, 5);

  // Next 的动态路由只需要 slug，其它字段不要放在 params 里
  const paths = limited.map((item) => ({ params: { slug: item.slug } }));

  return {
    paths,
    fallback: 'blocking'
  };
};

export const getStaticProps = async (ctx: any) => {
  const slug = ctx?.params?.slug as string | undefined;

  const filterPost = (post: any) => {
    if (!post) return null;

    const postDetails = post.content ?? '';
    const splitterIdx = postDetails.indexOf('<hr />');
    const content = splitterIdx !== -1 ? postDetails.slice(splitterIdx + 6) : postDetails;

    const title = post.title;
    const description = getPostDescription(post);
    const image = getPostImage(post);
    const author = getPostAuthor(post);
    const authorAvatar = getPostAuthorAvatar(post);
    const dateTime = post.dateGmt;

    return { content, title, description, image, author, authorAvatar, dateTime };
  };

  try {
    if (!slug) {
      return { props: {}, revalidate: 60, notFound: true };
    }

    // ❌ 不要在 getStaticProps 里再调用 getStaticPaths（会多余且放大失败面）
    // 如果你需要“侧边栏/推荐阅读”的标题列表，请单独写一个轻量接口去取列表
    const currentPost = await getPostBySlug(slug);

    const postInfo = filterPost(currentPost);
    if (!postInfo) {
      return { props: {}, revalidate: 60, notFound: true };
    }

    // 可选：这里单独获取“最近文章标题列表”之类的数据（注意同样要 try/catch + 默认空数组）
    const slugsAndTitles = { paths: [], fallback: 'blocking' };

    return {
      props: { post: postInfo, slugsAndTitles },
      revalidate: 60, // 适当延长一点
      notFound: false
    };
  } catch (error) {
    // 网络失败、DNS 问题等
    return {
      props: {},
      revalidate: 60,
      notFound: true
    };
  }
};
