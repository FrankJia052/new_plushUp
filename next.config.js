/** @type {import('next').NextConfig} */
const nextConfig = {
  swcMinify: true,  
  distDir: 'build',
  pageExtensions: ['ts', 'tsx'],
  images: {
    domains: [
      "claclawsbackend.s3.us-east-2.amazonaws.com",
      "claclawsimages-beta.s3.ca-central-1.amazonaws.com",
      "claclaws.s3.ca-central-1.amazonaws.com",
      "localhost:3000",
      "sample1.dmsolving.com",
      "clashclaws.s3.us-east-1.amazonaws.com"
    ],
  },



  async rewrites() {
    return [
        {
            source: '/sitemap.xml',
            destination: '/api/sitemap'
        }
    ];
},

  reactStrictMode: false,
  eslint: {
    dirs: ['pages', 'src'], // Only run ESLint on the 'pages' and 'src' directories during production builds (next build)
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: '*'
          }
        ]
      }
    ]
  }

  // headers: {
  //   'Access-Control-Allow-Origin': '*',
  //   // 'Access-Control-Allow-Methods': "GET,DELETE,PATCH,POST,PUT"
  // },
  // images: {
  //   remotePatterns: [
  //     {
  //       protocol: "https",
  //       hostname: "**",
  //     },
  //   ],
  // }
};

module.exports = nextConfig;
