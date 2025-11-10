export const DEFAULT_IMG = '/img/blogCover/broken_image.jpg'

export const API_URL = 'https://sample1.dmsolving.com/graphql'

const BlogCategory = {
  CLACLAWS: "claclaws",
  TOP: "top_blog",
  THINK: 'Think',
  NFT: 'NFT'

} 

const fetchAPI = async (query: any, {variables = {}} = {}) => {
    const headers = {'Content-Type': 'application/json'}

    const res = await fetch(API_URL, {
        method: 'POST',
        headers,
        body: JSON.stringify({query, variables})
    })

    const json = await res.json()
    if (json.errors) {
        console.error(json.errors)
        throw new Error('Failed to fetch API')
    }
    return json.data
}




export const getPostImage = (node: any) => {
    try {
        const image = node.featuredImage?.node?.sourceUrl || DEFAULT_IMG
        return encodeURI(image)
    } catch (e) {
        console.log('Error', e)
        // default image
        return DEFAULT_IMG
    }
}


// Fetch full details for each individual page
// For building props
export const getAllNewsArticles = async (first: any, after: any) => {

  
    try {
        const data = await fetchAPI(
            `query AllArticles($first: Int, $after: String) {
              posts(first: $first, after: $after, where: {categoryName: "${BlogCategory.CLACLAWS}"}) {
                edges {
                  node {
                    featuredImage {
                      node {
                        sourceUrl
                      }
                    }
                    slug
                    id
                    dateGmt
                    title
                    seo {
                      metaDesc
                    }
                    categories {
                      nodes {
                        name
                      }
                    }
                    author {
                      node {
                      avatar {
                          url
                        }
                        name
                      }
                    }
                  }
                }
                pageInfo {
                  hasNextPage
                  endCursor
                }
              }
            }`,
            {
                variables: {first, after}
            }
        )
        return data?.posts
    } catch (e) {
        console.log('Error', e)
        return {}
    }
}




export const getAllNewsArticlesByCategory = async (first: any, after: any, category: string) => {

  
  try {
      const data = await fetchAPI(
          `query AllArticles($first: Int, $after: String) {
            posts(first: $first, after: $after, where: {categoryName: "${category}"}) {
              edges {
                node {
                  featuredImage {
                    node {
                      sourceUrl
                    }
                  }
                  slug
                  id
                  dateGmt
                  title
                  seo {
                    metaDesc
                  }
                  categories {
                    nodes {
                      name
                    }
                  }
                  author {
                    node {
                    avatar {
                        url
                      }
                      name
                    }
                  }
                }
              }
              pageInfo {
                hasNextPage
                endCursor
              }
            }
          }`,
          {
              variables: {first, after}
          }
      )
      return data?.posts
  } catch (e) {
      console.log('Error', e)
      return {}
  }
}


export const getAllTopNewsArticles = async (first: any, after: any) => {

  
  try {
      const data = await fetchAPI(
          `query AllArticles($first: Int, $after: String) {
            posts(first: $first, after: $after, where: {categoryName: "${BlogCategory.TOP}"}) {
              edges {
                node {
                  featuredImage {
                    node {
                      sourceUrl
                    }
                  }
                  slug
                  id
                  dateGmt
                  title
                  seo {
                    metaDesc
                  }
                  categories {
                    nodes {
                      name
                    }
                  }
                  author {
                    node {
                    avatar {
                        url
                      }
                      name
                    }
                  }
                }
              }
              pageInfo {
                hasNextPage
                endCursor
              }
            }
          }`,
          {
              variables: {first, after}
          }
      )
      return data?.posts
  } catch (e) {
      console.log('Error', e)
      return {}
  }
}


export const getAllNewsArticleSlugs = async (first: number, after: string) => {
  try {
      const data = await fetchAPI(
          `query AllTestimonialImageSlugs($first: Int, $after: String) {
            posts(first: $first, after: $after, where: {categoryName: "${BlogCategory.CLACLAWS}"}) {
              edges {
                node {
                  slug
                  postFormats {
                    nodes {
                      name
                    }
                  }
                  id
                }
              }
              pageInfo {
                hasNextPage
                endCursor
              }
            }
          }`,
          {
              variables: {first, after}
          }
      )
      return data?.posts
  } catch (e) {
      console.log('Error', e)
      return {}
  }
}



export const getPostBySlug = async (slug: string) => {
  try {
      const data = await fetchAPI(
          `query FindSlug($slug: ID!) {
            post(id: $slug, idType: SLUG) {
              featuredImage {
                node {
                  sourceUrl
                }
              }
             
              author {
                node {
                avatar {
                    url
                  }
                  name
                }
              }
              postFormats {
                nodes {
                  name
                }
              }
              id
              slug
              content
              dateGmt
              title
            }
          }`,
          {
              variables: {slug}
          }
      )
      return data?.post
  } catch (e) {
      console.log('Error', e)
      return {}
  }
}


export const getPostAuthor = (node: any) => {
  try {
      return node.author?.node?.name || 'Nobody'
  } catch (e) {
      console.log('Error', e)
      return ''
  }
}


export const getPostAuthorAvatar = (node: any) => {
  try {
      return node.author?.node?.avatar?.url || DEFAULT_IMG
  } catch (e) {
      console.log('Error', e)
      return DEFAULT_IMG
  }
}


export const getPostDescription = (node: any) => {
  const content = node.content ?? ''
  const descLine = /<p>case_description:.*?(.*?)<\/p>/i.exec(content)
  return descLine ? descLine[1] : ''
}

