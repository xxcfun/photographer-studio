/** 站点全局配置 — 替换为你的真实信息 */
export const siteConfig = {
  name: 'xxcfun',
  title: '独立人像摄影师',
  slogan: '用光影记录情绪，让每一帧都有故事',
  priceFrom: 299,
  location: '上海 · 江浙沪可约',
  phone: '138-0000-0000',
  wechat: 'xxcfun_photo',
  email: 'hello@example.com',
  intro:
    '独立摄影师，索尼 + 富士双机创作。精通室内外专业布光，擅长情绪氛围感抓拍，自然不僵硬。服务涵盖个人写真、婚礼跟拍、领证纪实、周岁礼、二次元漫展与户外生活写真。',
  tags: ['双机位创作', '专业布光', '情绪抓拍', '全品类约拍'],
}

export const navLinks = [
  { name: '首页', path: '/' },
  { name: '作品', path: '/portfolio' },
  { name: '风格', path: '/style' },
  { name: '报价', path: '/service' },
  { name: '好评', path: '/testimonial' },
  { name: '联系', path: '/contact' },
]

export const services = [
  {
    id: 'portrait',
    icon: 'fa-user',
    title: '个人情绪写真',
    desc: '室内外情绪氛围拍摄，自然抓拍不僵硬',
    to: { path: '/portfolio', query: { cat: 'portrait' } },
  },
  {
    id: 'wedding',
    icon: 'fa-heart',
    title: '婚礼全天跟拍',
    desc: '仪式全程纪实，细腻捕捉每个感动瞬间',
    to: { path: '/portfolio', query: { cat: 'wedding' } },
  },
  {
    id: 'certificate',
    icon: 'fa-ring',
    title: '领证氛围跟拍',
    desc: '民政局 + 外景氛围感，轻松浪漫不刻意',
    to: { path: '/portfolio', query: { cat: 'certificate' } },
  },
  {
    id: 'baby',
    icon: 'fa-baby',
    title: '宝宝周岁礼',
    desc: '温馨家庭纪实，记录成长珍贵时刻',
    to: { path: '/portfolio', query: { cat: 'baby' } },
  },
  {
    id: 'anime',
    icon: 'fa-star',
    title: '二次元漫展',
    desc: '场照 / 正片，还原角色氛围与质感',
    to: { path: '/portfolio', query: { cat: 'anime' } },
  },
  {
    id: 'outdoor',
    icon: 'fa-tree',
    title: '户外生活写真',
    desc: '城市漫步、公园野餐，胶片感生活记录',
    to: { path: '/portfolio', query: { cat: 'outdoor' } },
  },
]

export const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1920&q=80',
    alt: '情绪人像氛围',
  },
  {
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80',
    alt: '婚礼纪实瞬间',
  },
  {
    image: 'https://images.unsplash.com/photo-1520854221256-17451cc791c5?w=1920&q=80',
    alt: '户外胶片生活照',
  },
]

export const equipment = {
  sony: {
    name: '索尼 · 高清纪实',
    device: 'Sony A7 系列 + 大师镜头',
    desc: '高动态范围、精准对焦，适合婚礼、领证、活动等大场面纪实。画面锐利通透，暗部细节丰富，真实还原现场光影。',
    features: ['4K 视频能力', '高速连拍抓拍', '弱光出色控噪', '专业人像焦段'],
    image: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=800&q=80',
  },
  fuji: {
    name: '富士 · 胶片氛围',
    device: 'Fujifilm X 系列 + 定焦镜头',
    desc: '经典胶片模拟色彩，低饱和莫兰迪质感。适合个人写真、生活照、漫展场照，营造文艺高级的氛围感。',
    features: ['经典胶片模拟', '复古色调直出', '轻便灵活创作', '氛围感色彩科学'],
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80',
  },
  lighting: {
    title: '专业布光理念',
    desc: '自然光 + 人造光精准控影。室内外均可搭建柔光/轮廓/发丝光，根据场景与情绪定制光比，打造高级质感人像。',
    points: [
      '窗光柔光人像',
      '闪光灯轮廓塑形',
      '发丝逆光氛围',
      '夜景氛围补光',
    ],
  },
}

export const portfolioCategories = [
  { id: 'all', label: '全部' },
  { id: 'portrait', label: '个人写真' },
  { id: 'wedding', label: '婚礼纪实' },
  { id: 'certificate', label: '领证拍摄' },
  { id: 'baby', label: '周岁礼' },
  { id: 'anime', label: '二次元漫展' },
  { id: 'outdoor', label: '户外生活照' },
]

/** 作品数据 — 将 image 替换为你的实拍作品 URL */
export const portfolioItems = [
  { id: 1, category: 'portrait', title: '午后窗光', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80', tall: true },
  { id: 2, category: 'portrait', title: '情绪特写', image: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=600&q=80', tall: false },
  { id: 3, category: 'wedding', title: '誓言时刻', image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&q=80', tall: false },
  { id: 4, category: 'wedding', title: 'First Look', image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600&q=80', tall: true },
  { id: 5, category: 'certificate', title: '领证笑容', image: 'https://images.unsplash.com/photo-1522673600610-f791a6da4859?w=600&q=80', tall: false },
  { id: 6, category: 'certificate', title: '红墙合影', image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=600&q=80', tall: true },
  { id: 7, category: 'baby', title: '周岁抓周', image: 'https://images.unsplash.com/photo-1515488042361-ee00e17a4b5c?w=600&q=80', tall: false },
  { id: 8, category: 'baby', title: '家庭温馨', image: 'https://images.unsplash.com/photo-1476703993599-003613a8b697?w=600&q=80', tall: true },
  { id: 9, category: 'anime', title: '漫展场照', image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&q=80', tall: true },
  { id: 10, category: 'anime', title: '正片氛围', image: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd8fe93?w=600&q=80', tall: false },
  { id: 11, category: 'outdoor', title: '公园漫步', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80', tall: false },
  { id: 12, category: 'outdoor', title: '城市胶片', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80', tall: true },
  { id: 13, category: 'portrait', title: '闺蜜合照', image: 'https://images.unsplash.com/photo-1529626455594-4ff080a97306?w=600&q=80', tall: false },
  { id: 14, category: 'outdoor', title: '海边日落', image: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=600&q=80', tall: true },
  { id: 15, category: 'wedding', title: '晚宴氛围', image: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=600&q=80', tall: false },
]

export const pricingPackages = [
  {
    id: 'portrait-basic',
    name: '个人写真 · 入门',
    price: '¥299 起',
    duration: '1.5 小时',
    retouch: '精修 8 张',
    location: '市内单场景',
    includes: ['索尼/富士双风格可选', '原片全送', '线上选片精修', '适合首次约拍体验'],
    featured: true,
  },
  {
    id: 'portrait-premium',
    name: '个人写真 · 氛围',
    price: '¥599 起',
    duration: '2.5 小时',
    retouch: '精修 18 张',
    location: '市内 2 场景',
    includes: ['专业布光拍摄', '情绪引导抓拍', '服装搭配建议', '精修调色定制'],
    featured: false,
  },
  {
    id: 'outdoor',
    name: '户外生活写真',
    price: '¥399 起',
    duration: '2 小时',
    retouch: '精修 12 张',
    location: '公园 / 街头 / 海边',
    includes: ['富士胶片风', '生活感抓拍', '情侣/闺蜜可拍', '氛围感后期'],
    featured: false,
  },
  {
    id: 'anime',
    name: '漫展场照 / 正片',
    price: '¥299 起',
    duration: '1 小时',
    retouch: '精修 6 张',
    location: '漫展现场 / 外景',
    includes: ['动作指导', '场照快速出图', '正片合成另议', '多角色可议价'],
    featured: false,
  },
  {
    id: 'certificate',
    name: '领证跟拍',
    price: '¥499 起',
    duration: '2.5 小时',
    retouch: '精修 15 张',
    location: '民政局 + 外景',
    includes: ['流程全程跟拍', '氛围感引导', '短视频花絮（可选）', '当日快修预告'],
    featured: false,
  },
  {
    id: 'baby',
    name: '周岁礼纪实',
    price: '¥599 起',
    duration: '3 小时',
    retouch: '精修 20 张',
    location: '家庭 / 酒店',
    includes: ['抓周仪式记录', '亲子互动抓拍', '家庭合影', '温馨调色风格'],
    featured: false,
  },
  {
    id: 'wedding',
    name: '婚礼全天跟拍',
    price: '¥1,999 起',
    duration: '全天',
    retouch: '精修 50 张',
    location: '仪式 + 晚宴',
    includes: ['双机位拍摄', '快剪预告 48h', '全程纪实 + 合影', '定制相册（可选）'],
    featured: false,
  },
]

export const testimonials = [
  {
    id: 1,
    name: '小雨',
    type: '个人写真',
    rating: 5,
    text: '摄影师很会引导情绪，完全不会尴尬。富士胶片色调太爱了，原片就很好看！',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    photo: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300&q=80',
  },
  {
    id: 2,
    name: '阿杰 & 小美',
    type: '领证跟拍',
    rating: 5,
    text: '领证全程跟拍很省心，抓到了好多自然瞬间。红墙外景那组朋友圈被问爆了。',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
    photo: 'https://images.unsplash.com/photo-1522673600610-f791a6da4859?w=300&q=80',
  },
  {
    id: 3,
    name: '团子妈',
    type: '周岁礼',
    rating: 5,
    text: '宝宝周岁抓周拍得很温馨，光线柔和不刺眼。精修色调很自然，全家都满意。',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80',
    photo: 'https://images.unsplash.com/photo-1515488042361-ee00e17a4b5c?w=300&q=80',
  },
  {
    id: 4,
    name: '星野',
    type: '漫展场照',
    rating: 5,
    text: '漫展人超多但出片很快，动作指导专业，后期合成效果还原度很高，会再约正片。',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80',
    photo: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=300&q=80',
  },
  {
    id: 5,
    name: 'Lynn',
    type: '婚礼跟拍',
    rating: 5,
    text: '双机位婚礼跟拍很完整，暗部细节也很好。快剪预告第二天就收到了，感动哭。',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    photo: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=300&q=80',
  },
  {
    id: 6,
    name: '可可',
    type: '户外生活照',
    rating: 5,
    text: '公园漫步那组胶片感绝了，像电影截图。摄影师布光很厉害，阴天也出片。',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80',
    photo: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=300&q=80',
  },
]

export const shootingNotes = [
  '预约需提前 3–7 天，旺季建议更早确认档期',
  '定金 30% 确认档期，拍摄结束后付尾款',
  '迟到超过 30 分钟可能影响拍摄时长，请准时到达',
  '恶劣天气可协商改期，不收取改期费用',
  '精修周期约 7–14 个工作日，可加急（另议）',
  '成片仅供个人非商用，商用需另行授权',
]
