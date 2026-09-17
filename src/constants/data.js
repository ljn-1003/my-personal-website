export const siteConfig = {
  name: '绯夜堤',
  role: 'AI 实践者',
  avatar: '/avatar.svg',
  github: 'https://github.com/feiyedi',
  email: 'feiyedi@example.com',
}

export const navLinks = [
  { key: 'home', label: '首页', icon: 'Home' },
  { key: 'projects', label: '项目', icon: 'Projects' },
  { key: 'media', label: 'AI影像', icon: 'Media' },
  { key: 'knowledge', label: '文章', icon: 'Knowledge' },
  { key: 'about', label: '关于我', icon: 'About' },
]

export const homeData = {
  title: 'AI 实践者',
  subtitle: 'Building things with AI',
  description: '我相信 AI 不是替代人类，而是放大每个人的创造力。我把 AI 真正用起来，让技术落到真实场景、解决真实问题。',
  featuredProjectIds: ['ai-pm-coach', 'snacks'],
}

export const projectsData = [
  {
    id: 'ai-pm-coach',
    name: 'AI-PM-Coach',
    icon: '🎯',
    description: '面向想转 AI 产品经理人群的能力诊断测评工具：15 道自适应题目测出 6 个能力维度短板，结合 LLM 生成个性化诊断与学习建议。',
    highlights: ['15 题自适应难度升降', '6 维能力雷达图', 'LLM 个性化诊断报告'],
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    link: 'https://github.com/ljn-1003/AI-PM-Coach',
    github: 'https://github.com/ljn-1003/AI-PM-Coach',
  },
  {
    id: 'snacks',
    name: '零食电商客服 Plan + Skill 可配置执行平台（MVP）',
    icon: '🛒',
    description: '一个把客服提问拆成「规划 → 逐步执行 → 每步留痕 → 风控审核」可观测链路，Skill/Prompt/模型参数后台热编辑即生效的零食电商客服 Demo。',
    highlights: ['决策可审计', '热编辑 + 能力白名单硬校验'],
    techStack: ['Python', 'FastAPI', 'HTML', 'JSON'],
    link: 'https://github.com/ljn-1003/Snacks',
    github: 'https://github.com/ljn-1003/Snacks',
  },
  {
    id: 'multi-channel-image-text',
    name: '三刊分发编辑室',
    icon: '📰',
    description: '一个把「热点关键词」变成微博 / 小红书 / 短视频三套文案、并补齐配图和分镜素材的 AIGC 编辑工作台。',
    highlights: ['渠道适配分发，而非一键群发', 'AI 起草、人把关'],
    techStack: ['Next.js', 'Coze', 'MiniMax', 'Tailwind'],
    link: 'https://github.com/ljn-1003/multi-channel-image-text',
    github: 'https://github.com/ljn-1003/multi-channel-image-text',
  },
  {
    id: 'resume-optimizer',
    name: '简历优化师',
    icon: '📄',
    description: '围绕目标岗位 JD 定制诊断与改写，一条链跑通「诊断 → 匹配 → 追问 → 改写 → 面试」，而不是一段通用润色。',
    highlights: ['JD 锚定，真实性优先'],
    techStack: ['Vanilla JS', 'Deepseek', 'Node'],
    link: 'https://github.com/ljn-1003/resume-optimizer',
    github: 'https://github.com/ljn-1003/resume-optimizer',
  },
  {
    id: 'contract-review-workbench',
    name: '契审',
    icon: '⚖️',
    description: '上传合同文件或直接粘贴文本，自动提取内容、识别条款风险、核验法律引用与企业主体信息，一键生成审查报告。',
    highlights: ['三重交叉核验，而不是「AI 读一遍」', '一键复制全部意见，飞书生成完整报告'],
    techStack: ['Coze工作流', '飞书（Lark）云文档', 'Node'],
    link: 'https://github.com/ljn-1003/contract-review-workbench',
    github: 'https://github.com/ljn-1003/contract-review-workbench',
  },
  {
    id: 'star-workshop',
    name: '星造工坊',
    icon: '✨',
    description: '以爱豆 IP 为核心，让粉丝从消费者变成共创者的二创生态平台。',
    highlights: ['人人可二创，次次有回报'],
    techStack: ['粉丝负责热爱', '星造工坊负责让热爱落地'],
    link: '/project/星造工坊',
    inProgress: true,
  },
]

export const knowledgeData = [
  {
    name: '从零到一：AI 产品经理的方法论',
    type: 'pdf',
    link: '#',
    date: '2025-03-15',
  },
  {
    name: '大语言模型产品设计思考',
    type: 'ppt',
    link: '#',
    date: '2025-02-20',
  },
  {
    name: '用户研究与需求分析方法',
    type: 'pdf',
    link: '#',
    date: '2025-01-10',
  },
  {
    name: 'B端产品设计规范与案例',
    type: 'docx',
    link: '#',
    date: '2024-12-05',
  },
  {
    name: 'AI Native 产品交互稿 v2.0',
    type: 'fig',
    link: '#',
    date: '2024-11-18',
  },
  {
    name: 'Prompt Engineering 实践指南',
    type: 'pdf',
    link: '#',
    date: '2024-10-22',
  },
  {
    name: '产品经理面试准备与作品集规划',
    type: 'ppt',
    link: '#',
    date: '2024-09-08',
  },
  {
    name: '数据驱动产品决策框架',
    type: 'docx',
    link: '#',
    date: '2024-08-15',
  },
]

export const aboutData = {
  bio: `你好，我是刘佳楠，一名大四在读的 AI 产品经理方向学生。

主修软件工程，具备扎实的技术基础。我专注于将 AI 能力转化为用户价值——理解技术边界、洞察用户需求、设计优雅的产品方案。

核心竞争力：
• 技术理解力：能读懂代码，能与工程师高效沟通
• 用户洞察力：擅长用户访谈、需求分析、竞品调研
• 产品设计力：熟练使用 Figma，能独立完成原型设计
• 数据思维：能用数据驱动产品决策和迭代

目前正在寻找 AI 产品方向的实习机会。如果你对我的作品感兴趣，欢迎通过邮件联系我。`,
  resumePdf: '#',
  agentUrl: 'https://your-agent-url.com/chat',
}

export const defaultAboutBlocks = [
  {
    id: 'intro',
    text: '你好，我是刘佳楠，一名大四在读的软件工程学生，即将迈入 AI 产品经理。',
    textAlign: 'left',
    images: [],
    imageAlign: 'left',
  },
  {
    id: 'belief',
    text: '我相信 AI 不是替代人类，而是放大每一个人的创造力。作为 AI 产品经理，我的使命是搭建技术与用户之间的桥梁，让 AI 真正服务于人。',
    textAlign: 'left',
    images: [],
    imageAlign: 'left',
  },
  {
    id: 'tech',
    text: '技术理解力 —— 能读懂代码，能与工程师高效沟通，把技术边界转化成产品边界。',
    textAlign: 'left',
    images: [],
    imageAlign: 'left',
  },
  {
    id: 'user',
    text: '用户洞察力 —— 擅长用户访谈、需求分析与竞品调研，从真实问题出发定义产品。',
    textAlign: 'left',
    images: [],
    imageAlign: 'left',
  },
  {
    id: 'design',
    text: '产品设计力 —— 熟练使用 Figma，能独立完成从原型到交互的完整设计。',
    textAlign: 'left',
    images: [],
    imageAlign: 'left',
  },
  {
    id: 'data',
    text: '数据思维 —— 用数据驱动决策与迭代，让每一个产品判断都有依据。',
    textAlign: 'left',
    images: [],
    imageAlign: 'left',
  },
  {
    id: 'ai-work',
    text: '我持续用 AI 完成真实产出：横屏 AI 漫剧、竖屏 AI 女装带货视频，从分镜、画面到成片均由 AI 参与。',
    textAlign: 'left',
    images: [],
    imageAlign: 'left',
  },
  {
    id: 'hiring',
    text: '目前正在寻找 AI 产品方向的实习机会，如果你对我的作品感兴趣，欢迎通过邮件联系我。',
    textAlign: 'left',
    images: [],
    imageAlign: 'left',
  },
]

export const fileTypeConfig = {
  pdf: { icon: '📄', color: '#ff6b9d', bgColor: 'rgba(255, 107, 157, 0.15)' },
  ppt: { icon: '📊', color: '#ff9ec1', bgColor: 'rgba(255, 158, 193, 0.15)' },
  docx: { icon: '📝', color: '#5b9bd5', bgColor: 'rgba(91, 155, 213, 0.15)' },
  fig: { icon: '🎨', color: '#a855f7', bgColor: 'rgba(168, 85, 247, 0.15)' },
  xlsx: { icon: '📋', color: '#4ade80', bgColor: 'rgba(74, 222, 128, 0.15)' },
  md: { icon: '📑', color: '#facc15', bgColor: 'rgba(250, 204, 21, 0.15)' },
  xmind: { icon: '🧠', color: '#f97316', bgColor: 'rgba(249, 115, 22, 0.15)' },
  image: { icon: '🖼️', color: '#38bdf8', bgColor: 'rgba(56, 189, 248, 0.15)' },
  file: { icon: '📁', color: '#9ca3af', bgColor: 'rgba(156, 163, 175, 0.15)' },
}

export const previewableTypes = ['pdf', 'image']
