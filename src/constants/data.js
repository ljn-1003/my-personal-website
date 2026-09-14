export const siteConfig = {
  name: '绯夜堤',
  role: 'AI Product Manager',
  avatar: '/avatar.svg',
  github: 'https://github.com/feiyedi',
  email: 'feiyedi@example.com',
}

export const navLinks = [
  { key: 'home', label: '首页', icon: 'Home' },
  { key: 'projects', label: '项目', icon: 'Projects' },
  { key: 'media', label: 'AI影像', icon: 'Media' },
  { key: 'knowledge', label: '知识库', icon: 'Knowledge' },
  { key: 'about', label: '关于我', icon: 'About' },
]

export const homeData = {
  title: 'AI × Product',
  subtitle: '用产品思维理解 AI，用 AI 能力重塑产品',
  description: '我相信 AI 不是替代人类，而是放大每个人的创造力。作为 AI 产品经理，我的使命是搭建技术与用户之间的桥梁，让 AI 真正服务于人。',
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
    description: '一个把客服提问拆成「规划 → 逐步执行 → 每步留痕 → 风控审核」可观测链路，Skill/Prompt/模型参数后台热编辑即生效的零食电商客服平台。',
    highlights: ['决策可审计', '热编辑 + 能力白名单硬校验'],
    techStack: ['Python', 'FastAPI', 'HTML', 'JSON'],
    link: 'https://github.com/ljn-1003/Snacks',
    github: 'https://github.com/ljn-1003/Snacks',
  },
  {
    id: 'data-dashboard',
    name: '数据分析仪表盘',
    icon: '📊',
    description: '企业级数据可视化平台，实时监控核心业务指标，驱动数据决策。',
    highlights: ['10 种可视化图表', '实时数据刷新', '权限分级管理'],
    techStack: ['Vue 3', 'ECharts', 'Go', 'ClickHouse'],
    link: '#',
  },
  {
    id: 'ai-cms',
    name: 'AI 内容管理平台',
    icon: '🤖',
    description: 'AI 驱动的企业内容管理系统，自动分类、标签、摘要生成。',
    highlights: ['NLP 自动摘要', '智能标签推荐', '支持多模态内容'],
    techStack: ['Next.js', 'Python FastAPI', 'LangChain', 'MongoDB'],
    link: '#',
  },
  {
    id: 'design-system',
    name: 'Bento Design System',
    icon: '🎨',
    description: '面向 AI SaaS 产品的设计系统，包含 50+ 组件和设计 Token。',
    highlights: ['50+ 可复用组件', 'Figma 设计稿同步', '支持暗色/亮色主题'],
    techStack: ['React', 'Storybook', 'Tailwind CSS', 'Figma'],
    link: '#',
  },
  {
    id: 'ai-chatbot',
    name: '智能客服机器人',
    icon: '💬',
    description: '基于大语言模型的企业智能客服，支持多轮对话和知识库检索。',
    highlights: ['95% 问题自动解决', '7×24 小时在线', '支持中英文双语'],
    techStack: ['Next.js', 'FastAPI', 'RAG', 'WebSocket'],
    link: '#',
  },
  {
    id: 'portfolio-analytics',
    name: '投资组合分析工具',
    icon: '📈',
    description: 'AI 驱动的投资分析平台，自动风险评估与资产配置建议。',
    highlights: ['实时风险预警', 'AI 投资建议', '多市场数据聚合'],
    techStack: ['React', 'Django', 'scikit-learn', 'Redis'],
    link: '#',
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
