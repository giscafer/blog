import { DefaultSeo } from 'next-seo'

const config = {
  title: 'Nicky Lao - Frontend Developer & Designer',
  description:
    '全栈开发，Builder，12年+大型复杂产品开发经验，5年大前端团队管理经验。熟悉React/Vue/Angular/小程序等前端框架，跨端APP Native、Electron、Ionic开发，熟悉Python/Node.js后端语言、DevOps等。目前从事全栈开发& Agent 开发，探索AI、本体赋能开发和业务。',
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://www.giscafer.com',
    site_name: 'giscafer | Nicky Lao',
    images: [
      {
        url: 'https://giscafer.com/avatar.png',
        alt: 'Nicky Lao',
      },
    ],
  },
  twitter: {
    handle: '@giscafer',
    site: '@giscafer',
    cardType: 'summary_large_image',
  },
}

const SEO = (): JSX.Element => {
  return <DefaultSeo {...config} />
}

export default SEO
