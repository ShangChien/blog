import type { Metadata, Site, Socials } from "@types";

export const SITE: Site = {
  TITLE: "ShangChien",
  DESCRIPTION:
    "陈尚千（Shangqian Chen / ShangChien）的个人主页与简历：聚焦三维分子生成（MolGPF、MolGPAO）、物理约束 GRPO 逆向设计（Loom）、分子研发云平台（Mol-Evo）、多智能体与工业材料 GraphRAG，以及 Molio 分子编辑器。",
  EMAIL: "hi@emm.sh",
  AUTHOR: "Shangqian Chen",
  NUM_POSTS_ON_HOMEPAGE: 3,
  NUM_PROJECTS_ON_HOMEPAGE: 6,
};

export const HOME: Metadata = {
  TITLE: "陈尚千",
  DESCRIPTION:
    "陈尚千（Shangqian Chen）的三维分子性质预测与生成研究、科研软件与平台项目及中英文简历。",
};

export const BLOG: Metadata = {
  TITLE: "技术文章",
  DESCRIPTION:
    "关于 AI 药物与材料研发平台工程边界、RDKit + PostgreSQL 分子结构检索及科研工具构建的技术笔记。",
};

export const PROJECTS: Metadata = {
  TITLE: "项目笔记",
  DESCRIPTION:
    "Loom 闭环分子逆向设计、MolGPF 与 MolGPAO 三维生成基础模型、Mol-Evo 云工作台、Ordin 多智能体与工业材料 GraphRAG、Molio 分子画板及结构检索数据库。",
};

export const SOCIALS: Socials = [
  {
    NAME: "GitHub",
    HREF: "https://github.com/ShangChien",
  },
  {
    NAME: "RSS",
    HREF: "/rss.xml",
  },
];
