// ============================================================================
// 宝积阁 Ratnakuta Pavilion - 东方顶级合香宗主品牌
// ============================================================================

// Hero Section Configuration
export interface HeroConfig {
  subtitle: string;
  titleLine1: string;
  titleLine2: string;
  tagline: string;
  chocolateText: string;
  ctaText: string;
  heroImage: string;
  leafImages: [string, string];
}

export const heroConfig: HeroConfig = {
  subtitle: "东方顶级合香宗主品牌",
  titleLine1: "万宝集聚",
  titleLine2: "功德圆满",
  tagline: "一生万物 · 以香合道",
  chocolateText: "承古法合香精髓 · 循药香同源之本",
  ctaText: "探索系列",
  heroImage: "images/百八礼耀禅珠1.jpg",
  leafImages: ["images/苍灵丹实图.jpg", "images/素尚丹实图.jpg"],
};

// Story Section Configuration
export interface StoryStatConfig {
  value: string;
  label: string;
}

export interface StoryConfig {
  label: string;
  heading: string[];
  headingAccent: string;
  paragraphs: string[];
  stats: StoryStatConfig[];
  storyImage: string;
}

export const storyConfig: StoryConfig = {
  label: "品牌故事",
  heading: ["根植东方香道", "正统文脉"],
  headingAccent: "以香合道",
  paragraphs: [
    "宝积阁（Ratnakuta Pavilion）取义《大宝积经》万宝集聚，功德圆满之核心理念，坚守一生万物，以香合道的品牌哲学。",
    "品牌以古方匠心为根基，融阴阳辩证之智，打造幻海高端定制、恒藏功效养生、观心圈层社交三大核心子品牌矩阵。",
    "贯通传统香道技艺、东方美学审美与当代高端生活方式，以正统合香重塑东方香品的文化高度与价值内核。"
  ],
  stats: [
    { value: "20+", label: "年传承" },
    { value: "100+", label: "古方配伍" },
    { value: "5000+", label: "香友信赖" }
  ],
  storyImage: "images/帝墨凝珠1.jpg",
};

// Product Section Configuration
export interface ProductConfig {
  label: string;
  heading: string[];
  headingAccent: string;
  productTitle: string;
  description: string;
  features: string[];
  price: string;
  priceLabel: string;
  specs: string;
  specsLabel: string;
  ctaPrimary: string;
  ctaSecondary: string;
  productImage: string;
}

export const productConfig: ProductConfig = {
  label: "核心系列",
  heading: ["三大子品牌", "臻品矩阵"],
  headingAccent: "合香之道",
  productTitle: "百八礼耀禅珠",
  description: "取佛教百八念珠之仪，以沉韵合香承载断除百八烦恼的禅意，为礼佛修心、静虑安神之佩，适配日常持念与禅修场景。",
  features: [
    "108颗合香珠",
    "沉香主调",
    "红玛瑙点缀",
    "禅修专用",
    "古法手作",
    "传承有序"
  ],
  price: "高端定制",
  priceLabel: "系列定位",
  specs: "幻海 / 恒藏 / 观心",
  specsLabel: "三大系列",
  ctaPrimary: "了解详情",
  ctaSecondary: "查看更多",
  productImage: "images/百八礼耀禅珠1.jpg",
};

// Explore Section Configuration
export interface HotspotConfig {
  id: string;
  x: number;
  y: number;
  title: string;
  description: string;
  iconType: "bird" | "pawprint" | "treepine" | "flower";
  image: string;
}

export interface ExploreConfig {
  label: string;
  heading: string[];
  headingAccent: string;
  description: string;
  hint: string;
  exploreImage: string;
  hotspots: HotspotConfig[];
}

export const exploreConfig: ExploreConfig = {
  label: "五行神兽",
  heading: ["东方神兽", "香丹系列"],
  headingAccent: "五行合香",
  description: "循五行相生之理，以五色合香对应金木水火土，承载调和运势、养生护身之愿。",
  hint: "点击探索各款香丹详情",
  exploreImage: "images/五行开运1.jpg",
  hotspots: [
    {
      id: "cangling",
      x: 20,
      y: 30,
      title: "苍灵丹 · 木",
      description: "守护神兽：东方青龙。核心配方：沉香、檀香、乳香、丁香、甘松、玄参、麝香。疏肝解郁，适配春季养肝。",
      iconType: "treepine",
      image: "images/苍灵丹实图.jpg"
    },
    {
      id: "liyao",
      x: 80,
      y: 25,
      title: "礼曜丹 · 火",
      description: "守护神兽：南方朱雀。核心配方：沉香、檀香、乳香、金沙降、安息香、大黄。开窍醒神，契合夏季养心。",
      iconType: "bird",
      image: "images/礼耀丹实图.jpg"
    },
    {
      id: "kunhou",
      x: 50,
      y: 50,
      title: "坤厚丹 · 土",
      description: "守护神兽：中央麒麟。核心配方：茴香、丁香、零陵香、檀香、甘松、龙脑。温中散寒，四季固本培元。",
      iconType: "pawprint",
      image: "images/坤厚丹实图.jpg"
    },
    {
      id: "sushang",
      x: 25,
      y: 70,
      title: "素商丹 · 金",
      description: "守护神兽：西方白虎。核心配方：玄参、檀香、大黄、丁香、甘松、麝香、炼蜜。滋阴润燥，贴合秋季养生。",
      iconType: "flower",
      image: "images/素尚丹实图.jpg"
    },
    {
      id: "ningmo",
      x: 75,
      y: 75,
      title: "凝墨丹 · 水",
      description: "守护神兽：北方玄武。核心配方：枫香、玄参、檀香、乳香。补肾纳气，适配冬季藏精养生。",
      iconType: "treepine",
      image: "images/凝墨丹实图.jpg"
    }
  ],
};

// Tasting Section Configuration
export interface TastingCardConfig {
  iconType: "eye" | "wind" | "sparkles";
  title: string;
  description: string;
  notes: string[];
}

export interface FlavorBarConfig {
  label: string;
  value: number;
  color: string;
}

export interface TastingConfig {
  label: string;
  heading: string[];
  headingAccent: string;
  description: string;
  tastingCards: TastingCardConfig[];
  flavorWheel: {
    title: string;
    description: string;
    tags: string[];
    bars: FlavorBarConfig[];
  };
}

export const tastingConfig: TastingConfig = {
  label: "品鉴指南",
  heading: ["合香品鉴", "五感体验"],
  headingAccent: "香韵之道",
  description: "以眼观色、以鼻闻香、以手触质、以心悟道，感受东方合香的层次与深度。",
  tastingCards: [
    {
      iconType: "eye",
      title: "观色",
      description: "珠体圆润饱满，色泽自然沉稳，纹理细腻有致",
      notes: ["色泽沉稳", "纹理自然", "珠圆玉润"]
    },
    {
      iconType: "wind",
      title: "闻香",
      description: "初闻清雅，中调醇厚，尾韵绵长，层次丰富",
      notes: ["前调清雅", "中调醇厚", "尾韵绵长"]
    },
    {
      iconType: "sparkles",
      title: "悟道",
      description: "以香为媒，观照内心，达到身心合一之境",
      notes: ["静心凝神", "修身养性", "以香合道"]
    }
  ],
  flavorWheel: {
    title: "香韵轮盘",
    description: "东方合香的香韵层次，融合草本、木质、花香、药香等多重元素",
    tags: ["沉香", "檀香", "乳香", "丁香", "甘松", "玄参", "麝香", "龙脑"],
    bars: [
      { label: "沉香", value: 95, color: "#2c3e50" },
      { label: "檀香", value: 90, color: "#8b7355" },
      { label: "乳香", value: 75, color: "#d4af37" },
      { label: "草本", value: 70, color: "#5d7a5d" },
      { label: "药香", value: 65, color: "#6b4c3a" }
    ]
  },
};

// Footer Section Configuration
export interface SocialLinkConfig {
  platform: "instagram" | "facebook" | "twitter";
  href: string;
}

export interface NavLinkConfig {
  label: string;
  href: string;
}

export interface PolicyLinkConfig {
  label: string;
  href: string;
}

export interface FooterConfig {
  brandName: string;
  brandTagline: string;
  brandDescription: string;
  socialLinks: SocialLinkConfig[];
  navSectionTitle: string;
  navLinks: NavLinkConfig[];
  contactSectionTitle: string;
  contactAddress: string;
  contactPhone: string;
  contactEmail: string;
  newsletterTitle: string;
  newsletterDescription: string;
  newsletterPlaceholder: string;
  newsletterButton: string;
  copyright: string;
  policyLinks: PolicyLinkConfig[];
}

export const footerConfig: FooterConfig = {
  brandName: "宝积阁",
  brandTagline: "Ratnakuta Pavilion",
  brandDescription: "以正统合香重塑东方香品的文化高度与价值内核，成为东方合香领域的标杆品牌。",
  socialLinks: [
    { platform: "instagram", href: "#" },
    { platform: "facebook", href: "#" },
    { platform: "twitter", href: "#" }
  ],
  navSectionTitle: "快速导航",
  navLinks: [
    { label: "首页", href: "#" },
    { label: "品牌故事", href: "#story" },
    { label: "臻品展示", href: "#gallery" },
    { label: "香珠详解", href: "#beads" },
    { label: "五行香丹", href: "#explore" },
    { label: "品鉴指南", href: "#tasting" },
    { label: "联系我们", href: "#contact" }
  ],
  contactSectionTitle: "联系方式",
  contactAddress: "中国 · 东方香道文化中心",
  contactPhone: "+86 400-888-8888",
  contactEmail: "contact@ratnakuta.com",
  newsletterTitle: "订阅香讯",
  newsletterDescription: "订阅我们的香道资讯，获取最新产品信息与香道文化分享。",
  newsletterPlaceholder: "请输入您的邮箱",
  newsletterButton: "订阅",
  copyright: "2026 宝积阁 Ratnakuta Pavilion. 保留所有权利。",
  policyLinks: [
    { label: "隐私政策", href: "#" },
    { label: "服务条款", href: "#" },
    { label: "退换政策", href: "#" }
  ],
};

// Site Metadata
export interface SiteConfig {
  title: string;
  description: string;
  language: string;
}

export const siteConfig: SiteConfig = {
  title: "宝积阁 Ratnakuta Pavilion - 东方顶级合香宗主品牌",
  description: "宝积阁根植东方香道正统文脉，以古方匠心为根基，打造幻海高端定制、恒藏功效养生、观心圈层社交三大核心子品牌矩阵。",
  language: "zh-CN",
};

// ============================================================================
// 合香珠产品展示配置
// ============================================================================

export interface IncenseBeadProduct {
  id: string;
  name: string;
  description: string;
  image: string;
  category: "zen" | "elegant" | "minimal";
}

export const incenseBeadProducts: IncenseBeadProduct[] = [
  {
    id: "baili",
    name: "百八礼耀禅珠",
    description: "取佛教百八念珠之仪，以沉韵合香承载断除百八烦恼的禅意",
    image: "images/百八礼耀禅珠1.jpg",
    category: "zen"
  },
  {
    id: "chiyin",
    name: "赤银清欢",
    description: "承苏轼人间有味是清欢之境，暖朱香珠缀以银饰",
    image: "images/赤银清欢1.jpg",
    category: "elegant"
  },
  {
    id: "diming",
    name: "帝墨凝珠",
    description: "以浓墨般沉厚香韵为骨，藏尊贵沉稳之气度",
    image: "images/帝墨凝珠1.jpg",
    category: "elegant"
  },
  {
    id: "haiyun",
    name: "海韵香尘",
    description: "取碧海清灵之意，清透蓝调珠体配开阔香韵",
    image: "images/海韵香尘1.jpg",
    category: "elegant"
  },
  {
    id: "kunhouz",
    name: "坤厚镇邪",
    description: "承坤厚载物的大地力量，承载镇宅安身之愿",
    image: "images/坤厚镇邪1.jpg",
    category: "zen"
  },
  {
    id: "meixiang",
    name: "莓香蕴坤",
    description: "以清甜莓果为香韵基底，藏女性温婉滋养之态",
    image: "images/莓香蕴坤1.jpg",
    category: "elegant"
  },
  {
    id: "moyun",
    name: "墨韵守护",
    description: "以墨色沉韵为韵，藏温柔守护之意",
    image: "images/墨韵守护1.jpg",
    category: "minimal"
  },
  {
    id: "mozhu",
    name: "墨朱清和",
    description: "取墨色天地与朱红暖意相融之态，香韵清和温润",
    image: "images/墨朱清和1.jpg",
    category: "minimal"
  },
  {
    id: "wuxing",
    name: "五行开运",
    description: "循传统五行相生之理，以五色合香对应金木水火土",
    image: "images/五行开运1.jpg",
    category: "zen"
  },
  {
    id: "xiangyin",
    name: "香银观心",
    description: "以合香配银饰为形，取观照内心、自省澄明之禅意",
    image: "images/香银观心1.jpg",
    category: "zen"
  },
  {
    id: "xiangyun",
    name: "香云守心",
    description: "以香韵如云、萦绕不散为喻，藏坚守本心之境",
    image: "images/香云守心1.jpg",
    category: "zen"
  },
  {
    id: "xingmo",
    name: "星墨相濡",
    description: "以星点墨色为饰，取相濡以沫、心意相通之美意",
    image: "images/星墨相濡1.jpg",
    category: "elegant"
  },
  {
    id: "yixian",
    name: "一线静尘",
    description: "以一线穿珠为极简形制，取隔绝喧嚣、静尘安心之意",
    image: "images/一线静尘1.jpg",
    category: "minimal"
  },
  {
    id: "yingmo",
    name: "樱墨银华",
    description: "融樱花柔润、墨色沉韵、银饰光华于一体",
    image: "images/樱墨银华1.jpg",
    category: "elegant"
  },
  {
    id: "yingxiang",
    name: "樱香云栖",
    description: "以樱花清甜香韵为引，取如云栖居、自在闲适之境",
    image: "images/樱香云栖1.jpg",
    category: "elegant"
  },
  {
    id: "zhumo",
    name: "朱墨凝香",
    description: "以朱红与墨色撞色为形，凝合香之醇厚绵长",
    image: "images/朱墨凝香1.jpg",
    category: "elegant"
  }
];
