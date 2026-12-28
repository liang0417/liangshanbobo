export const siteIdentity = {
  name: "Liangshanbobo",
  mark: "LSB",
  githubHandle: "liang0417",
  githubUrl: "https://github.com/liang0417",
  repositoryUrl: "https://github.com/liang0417/liangshanbobo",
} as const;

export const navigation = [
  { label: "首页", href: "/" },
  { label: "文章", href: "/articles" },
  { label: "开源", href: "/#open-source" },
  { label: "关于", href: "/about" },
];

// 同一项目可能同时有已合并和开放的 PR，按状态分行，避免把项目状态套到每条改动上。
export const contributions = [
  {
    project: "RAGFlow", repo: "infiniflow/ragflow", status: "已合并",
    changes: [[20859, "让检索结果返回编译标记 compile_kwd"], [19606, "修正 Python 后端的前端代理启动说明"]],
  },
  {
    project: "crewAI", repo: "crewAIInc/crewAI", status: "已合并",
    changes: [[7336, "补充回归测试，验证工具直接返回答案时不会再次调用模型"]],
  },
  {
    project: "FastMCP", repo: "PrefectHQ/fastmcp", status: "已合并",
    changes: [[5183, "修复 OAuth 授权码换取令牌时重复传递 scope 的兼容性问题"]],
  },
  {
    project: "ASu-skills", repo: "Hisn00w/ASu-skills", status: "已合并",
    changes: [
      [140, "统一 19 套简历模板的编辑器"], [164, "共享自动保存和字号控制"],
      [167, "让单页简历自动适配 A4"], [169, "新增 npm 安装工具"], [133, "修复 OpenCode 安装遗漏共享资源的问题"],
    ],
  },
  {
    project: "Ant Design X", repo: "ant-design/x-markdown-mini", status: "已合并",
    changes: [[18, "在小程序文档中用多语言提示替换失效的支付宝预览二维码"]],
  },
  {
    project: "Wesnoth", repo: "wesnoth/wesnoth", status: "草稿",
    changes: [
      [11892, "修复 Lua 表索引后漏提取译文的问题"], [11887, "每首曲目只保留最近两次播放记录"],
      [11879, "让命令行多人游戏支持跳过剧情"],
    ],
  },
  {
    project: "Dify", repo: "langgenius/dify", status: "草稿",
    changes: [[49400, "补全控制台缓存失效策略文档"], [48561, "修正 difyctl 命令发现与测试覆盖说明"]],
  },
  {
    project: "crewAI", repo: "crewAIInc/crewAI", status: "开放中",
    changes: [[7727, "适配严格模式下可为空的工具字段"], [7813, "按数据库方言生成 SQL 工具提示"]],
  },
  {
    project: "Langflow", repo: "langflow-ai/langflow", status: "开放中",
    changes: [[15091, "隔离单个追踪组件的初始化失败，保留其他追踪能力"]],
  },
  {
    project: "Agno", repo: "agno-agi/agno", status: "开放中",
    changes: [[10042, "工具调用超限后终止模型响应循环"]],
  },
  {
    project: "Harness", repo: "harness/harness", status: "开放中",
    changes: [[3721, "兼容 Git 无效对象错误消息的大小写差异"]],
  },
] as const;

export const experience = [
  {
    period: "NOW",
    role: "Independent AI Builder",
    summary: "用 Agent、RAG 与自动化构建可验证、可持续迭代的真实产品。",
  },
  {
    period: "BUILDING",
    role: "One-Person Company Explorer",
    summary: "探索一个人借助 AI、开源与系统化工作流可以走多远。",
  },
  {
    period: "FOUNDATION",
    role: "Systems Builder",
    summary: "把服务端、数据、产品与交付经验沉淀为可复用的构建能力。",
  },
];
