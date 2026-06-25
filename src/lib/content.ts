// All real content extracted verbatim from https://funshinecareerconsulting.com/

export const NAV_LINKS = [
  { label: "首页", href: "#top" },
  { label: "导师展示", href: "#tutor" },
  { label: "学员案例", href: "#cases" },
  { label: "关于FCC", href: "#about" },
  { label: "产品详解", href: "#product" },
  { label: "联系我们", href: "#touch" },
];

export const HERO = {
  brand: "FCC",
  name: ["FUNSHINE", "CAREER", "CONSULTING"],
};

export const BANNER = {
  image: "/images/tutor.webp",
  enLine1: "We Stand by the Next Generation",
  enLine2: "Own Our Career Future",
  zh: "我们与新世代并肩 掌握我们这一代的职业方向",
};

export type Mentor = {
  letter: string;
  name?: string;
  role: string;
  org?: string;
  photo?: string;
  bio?: string;
};

// Two featured partners (with portrait photos)
export const FEATURED_MENTORS: Mentor[] = [
  {
    letter: "徐",
    name: "徐天石",
    role: "Consulting Partner",
    org: "波士顿咨询公司 全球合伙人兼董事",
    photo: "/images/tutor1.png",
  },
  {
    letter: "林",
    name: "林晓斌",
    role: "Internet Product Partner",
    org: "腾讯云前任副总裁",
    photo: "/images/tutor2.png",
  },
];

// Letter-coded mentor cards
export const MENTORS: Mentor[] = [
  {
    letter: "S",
    role: "华尔街投行风控与财会",
    bio: "毕业于纽约市立大学巴鲁克商学院，获取财会科学硕士学位，巴鲁克商学院财会社副主席，斯坦罗斯教学部教授助理。纽约州注册会计师，3个月高分通过注会全部科目。四大及华尔街投行多年工作经验，精通财会、金融、审计、投资银行、房地产和对冲基金领域，并有广泛的金融社交圈。目前就职顶尖投行风险管理部门，并在一家房地产私募基金和一家科技创业公司作为首席金融咨询师。致力于为学生提供书本知识、实际经验及就职指导。",
  },
  {
    letter: "Q",
    role: "企业数据决策与AI应用实战",
    bio: "MBA毕业于香港大学，拥有超过10年咨询、商业分析与运营智能经验，现任香港某知名上市公司业务规划与分析经理，负责集团P&L管理、KPI框架与实时数据报告。擅长SQL、Python、Tableau与AI定价模型，具备丰富的跨部门执行。曾独立开发AI应用，拥有Google与IBM数据分析认证。熟悉校招与社招流程，擅长简历优化与面试辅导。",
  },
  {
    letter: "J",
    role: "战略咨询与Case面试精讲",
    bio: "毕业于加拿大TOP大学本科，及美国约翰斯霍普金斯大学硕士学位，曾获得多个名企咨询实习经验，其中包括普华永道、罗兰贝格、贝恩。曾就职于某外资精品战略咨询公司，负责企业内部战略规划、数字化转型等项目落地及实施。现任香港地区某顶尖金融科技公司咨询顾问。具有丰富的面试实战及辅导经验。",
  },
  {
    letter: "K",
    role: "百亿规模机构资源与洞察",
    bio: "香港Top3高校金融学硕士，现任职于Top10公募基金机构销售部。对接保险、银行金融市场部、券商资管等机构投资经理，服务资产管理规模近百亿元。深度联动公募产品、交易、投研部门，掌握各业务条线运作模式及协作机制。擅长课程求职规划、单面/群面辅导、简历修改、技术问题准备。",
  },
  {
    letter: "R",
    role: "零基础转数据科学规划与面试",
    bio: "现任某顶级Fintech公司MLE，丰富的Modeling/ML DS mock Interview经历，熟悉Technical round和Behavior round的不同要求，包括ML八股、Amazon LP等。擅长帮助同学提前建立 Networking Database，帮助内向的同学找到其最好的 Networking 方法，帮助许多商科学弟学妹找到美国转data的optimal投递路径和方向。",
  },
  {
    letter: "T",
    role: "中英电商与品牌营销实战",
    bio: "硕士毕业于英国利兹大学商学院，本科毕业于中国传媒大学新闻学院。7年新媒体，5年市场营销品牌推广，3年电商经验。目前就职某大厂电商部门，Base英国伦敦。有自己的副业，海外品牌进中国电商+Marketing代运营。擅长Networking、简历精修、模拟面试、Marketing、Branding、新媒体、大厂运营相关。",
  },
  {
    letter: "K",
    role: "顶尖投行求职与全程规划",
    bio: "本科毕业于英国Top2院校医学专业，硕士毕业于英国顶尖商学院，毕业后在四大伦敦所从事Deals Advisory交易咨询，跳槽获四家MBB投行offer，并在同一批次中提前晋升为Vice President，目前在一家买方任职。擅长暑期实习&校招&Spring Week申请，投行、四大、咨询申请Timeline建议，简历修改，面试准备及mock等。",
  },
  {
    letter: "Q",
    role: "互联网AI产品求职实战",
    bio: "目前在清华系AI创业公司担任VP，此前在百度担任AI产品经理，主要负责百度云CV领域大模型，如AIGC创作、视频处理等产品。在腾讯负责PaaS、SaaS文旅。熟悉AIGC产品化、商业方案、行业落地。FCC明星导师，已助力多位学员跨行求职产品经理、AI方向全职工作。",
  },
  {
    letter: "G",
    role: "资深顾问视角的面试精讲",
    bio: "毕业于QS前100财务管理硕士，知名985院校MBA；曾任职于知名外资管理咨询、市场调研公司多年，充分了解相关行业公司现状、业务模式、用人标准、发展趋势。熟悉国内校招全流程，擅长管理咨询、战略、行研、市场调研相关岗位面试、笔试辅导，并对职业规划有深刻理解。",
  },
];

export const TUTOR_LOGOS = Array.from(
  { length: 27 },
  (_, i) => `/images/tutor-icon${i + 1}.png`,
);

export type CaseItem = { company: string; tag: string; name: string };
export const CASE_TABS: { label: string; items: CaseItem[] }[] = [
  {
    label: "金融&咨询",
    items: [
      { company: "埃森哲", tag: "分析师", name: "Devon" },
      { company: "Bain", tag: "2025 Spring PTA offer", name: "Lucas" },
      { company: "美国银行", tag: "Application Update", name: "Evan" },
      { company: "PwC", tag: "暑期实习", name: "Kevin" },
    ],
  },
  {
    label: "AI&互联网",
    items: [
      { company: "字节跳动", tag: "产品经理", name: "Mia" },
      { company: "腾讯", tag: "2025 校招 offer", name: "Leo" },
      { company: "阿里巴巴", tag: "数据科学", name: "Yuki" },
      { company: "百度", tag: "AI 产品实习", name: "Tony" },
    ],
  },
  {
    label: "其他",
    items: [
      { company: "宝洁", tag: "管培生", name: "Cindy" },
      { company: "欧莱雅", tag: "市场营销", name: "Ann" },
      { company: "联合利华", tag: "供应链", name: "Sam" },
      { company: "字节电商", tag: "运营 offer", name: "Bella" },
    ],
  },
];

export const ABOUT = {
  images: [
    "/images/about1.png",
    "/images/about2.png",
    "/images/about3.webp",
    "/images/about4.png",
  ],
  zh: "FCC 作为 Boutique Career Agency，始终关注亚太、北美以及英国的高薪行业与新兴行业，持续研究职场战略发展态势，我们吸纳来自全球的顶尖金融、战略咨询、科技新贵及独角兽企业等一线从业者，形成的 FCC 导师顾问团队，提供私人型的职业咨询与策略指导，不仅帮助客户踏入世界顶级公司，更致力于探索职业发展的多元可能性，为客户规划职场的永续发展路径。",
  en: "FCC, a boutique career agency, consistently focuses on high-growth sectors within Asia-Pacific, North America, and the UK. We continuously analyze strategic workplace trends and maintain a global panel of elite advisors from top finance, strategic consulting, tech innovators, and unicorn companies. Offering personalized career consulting and strategic guidance, we not only empower clients to secure positions at top global companies but also explore diverse career possibilities, designing sustainable career growth paths for lifelong professional success.",
};

export const SPECIAL = {
  zh1: "我们从金融、咨询的看家本领出发",
  zh2: "更全力押注驱动人类进步的新赛道",
  en1: "Rooted in finance & consulting expertise,",
  en2: "We bet big on game-changing fields moving humanity forward.",
  marquee: ["Light Your Path", "Build Real Skills", "Play Long Game"],
  spiritTitle: "探索精神",
  spiritZh:
    "我们与新世代并肩，发掘全球高潜力职业赛道，看清全球真正有潜力的职业机会（尤其是内地、香港、北美和英国）。通过一线行业动态和真实企业内幕，让你少走弯路，在职业选择的关键时刻心里有底。",
  spiritEn:
    "We help you spot truly promising career opportunities worldwide (especially in APAC, North America & UK). With frontline industry trends and insider knowledge, we cut through the noise so you can make confident decisions at career crossroads.",
  sectorsIntro: "在传统金融咨询等领域之外，我们也关注着……",
  sectors: [
    { title: "大健康", desc: "Biotech", image: "/images/other1.webp" },
    { title: "数字智能", desc: "生成式 AI、云计算、大数据", image: "/images/other2.webp" },
    { title: "跨境出海", desc: "科技出海、电商出海", image: "/images/other3.webp" },
    { title: "半导体", desc: "汽车芯片、AI 芯片、存储芯片", image: "/images/other4.webp" },
    { title: "双碳", desc: "绿色金融、储能", image: "/images/other5.webp" },
  ],
};

export const TEAM = {
  founders: [
    {
      name: "赫子",
      role: "Co-Founder",
      photo: "/images/team1.webp",
      quote: ["我自己找工作只能找一份", "现在我可以帮一万个同学找到工作"],
    },
    {
      name: "Rebecca",
      role: "Co-Founder",
      photo: "/images/team2.webp",
      quote: ["帮同学拿到 Offer", "比自己通关 Offer 更有成就感"],
    },
  ],
  members: Array.from({ length: 8 }, (_, i) => `/images/team${i + 3}.webp`),
  departments: [
    { zh: "职规教研部门", en: "Career & Curriculum Department" },
    { zh: "求职咨询部门", en: "Career Consulting Department" },
    { zh: "品牌运营部门", en: "Brand Operations Department" },
    { zh: "客服运营部门", en: "Customer Service Operations Department" },
    { zh: "导师运营部门", en: "Mentor Operations Department" },
    { zh: "后期服务部门", en: "Post-Service Department" },
    { zh: "人事行政部门", en: "HR & Administration Department" },
    { zh: "商务合作部门", en: "Business Partnerships Department" },
  ],
};

export type ServicePhase = {
  phase: number;
  en: string;
  zh: string;
  descZh: string;
  descEn: string;
};
export const SERVICES: ServicePhase[] = [
  {
    phase: 1,
    en: "Background Assessment",
    zh: "背景诊断",
    descZh: "科学测评学员背景与职业兴趣，定制个性化求职方案，解决方向迷茫问题。",
    descEn:
      "Conduct scientific evaluation of candidates' qualifications and career interests to develop customized job search strategies.",
  },
  {
    phase: 2,
    en: "Consultant Matching",
    zh: "顾问匹配",
    descZh: "精准匹配行业专家导师，优化申请材料与人脉网络，强化职业竞争力。",
    descEn:
      "Precisely match candidates with industry expert mentors to optimize application materials and professional networks.",
  },
  {
    phase: 3,
    en: "Mentorship Program",
    zh: "导师指导",
    descZh: "多位资深导师一对一/小班教学，系统搭建知识体系与实战经验，覆盖跨行业转型支持。",
    descEn:
      "Provide 1-on-1 coaching by multiple senior mentors to tailor knowledge system development and cross-industry transition support.",
  },
  {
    phase: 4,
    en: "Simulation Training",
    zh: "实战模拟",
    descZh: "多轮 Mock 面试密集高强度演练，行为/技术/案例拆解，系统性提升面试能力。",
    descEn:
      "Conduct intensive mock interviews with rotating expert trainers to improve behavioral, technical, and case analysis capabilities.",
  },
  {
    phase: 5,
    en: "Career Analytics",
    zh: "职场分析",
    descZh: "提供策略与职业发展建议，涵盖网络内推、实习/全职岗位规划与路径优化。",
    descEn:
      "Deliver offer evaluation strategies and career development guidance, including networking and employment planning.",
  },
  {
    phase: 6,
    en: "Final Push",
    zh: "最终申请",
    descZh: "系统化支持全职申请，对接行业领军与校友网络，推进流程与谈薪建议。",
    descEn:
      "Provide end-to-end support for full-time applications, connecting candidates with top industry leaders and alumni networks.",
  },
];

export type Strategy = { en: string; zh: string; line1: string; line2: string; image: string };
export const STRATEGIES: Strategy[] = [
  {
    en: "Backend Support",
    zh: "后台客服",
    line1: "1对4专属顾问群",
    line2: "1对1制定个人职业规划",
    image: "/images/strategy1.png",
  },
  {
    en: "Core Consultant",
    zh: "核心顾问",
    line1: "1对4专属顾问群",
    line2: "梳理方向答疑解惑",
    image: "/images/strategy2.png",
  },
  {
    en: "Industry Expert",
    zh: "行业专家",
    line1: "1对4专属顾问群",
    line2: "头部一线从业者解决行业问题",
    image: "/images/strategy3.png",
  },
  {
    en: "Career Mentor",
    zh: "教研导师",
    line1: "1对4专属顾问群",
    line2: "解决岗位信息差锁定心仪岗位",
    image: "/images/strategy4.png",
  },
];

export const PRODUCT = {
  images: ["/images/product1.png", "/images/product2.png"],
};

export type Faq = { zh: string; en: string; answer: string };
export const FAQS: Faq[] = [
  {
    zh: "FCC的服务包括社招咨询吗？",
    en: "Does FCC provide services for experienced hires?",
    answer: "我们目前仅关注校招咨询，暂未开放相关的服务，如您感兴趣可以保持期待。",
  },
  {
    zh: "FCC最与众不同的点是？",
    en: "What makes FCC truly unique?",
    answer:
      "我们保持着年轻视角，始终关注学员的核心职业发展需求，我们的管理团队均有外资、金融等百万年薪的工作履历，从传统高薪行业出发，更关注新兴行业、新赛道的求职。",
  },
  {
    zh: "报名后，要立刻确定申请方向吗？",
    en: "Must applicants immediately confirm their career direction upon registration?",
    answer:
      "不需要，我们更关注学员可以探索自己热爱的行业与方向，而不是盲目从众；我们希望与学员共同探索，去找到一份理想的职业机会。",
  },
  {
    zh: "一般多久可以拿到offer？",
    en: "How long does it typically take to receive an offer?",
    answer:
      "每个人情况不同，具体的成果也不同，建议咨询 FCC 顾问，我们会根据您的情况，给出专业建议与合适的方案。",
  },
];

export const OFFICES = [
  {
    en: "Chengdu Office, China",
    zh: "中国·成都办公室",
    addrZh: "成都市国际金融中心 IFS 二号办公楼 2801　电话 400 015 5158",
    addrEn: "28F, Tower 2, Chengdu International Finance Square (IFS), Chengdu, China",
    image: "/images/touch1.webp",
  },
  {
    en: "Singapore Office",
    zh: "新加坡办公室",
    addrZh: "新加坡莱佛士广场 30 号　邮编 048622",
    addrEn: "30 Raffles Pl, Singapore 048622",
    image: "/images/touch2.webp",
  },
];

export const CONTACT = {
  qr: ["/images/qr1.png", "/images/qr2.png"],
  wechat: "/images/wechat.png",
  logoFooter: "/images/logo-footer.png",
  kefu: "/images/kefu.png",
  brochure: "/品牌手册.pdf",
  phone: "400 015 5158",
  copyright: "© 2025 Funshine Career",
  icp: "蜀ICP备2025153008号-2",
  police: "川公网备",
};
