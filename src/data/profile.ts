import type { Locale } from "@lib/i18n";

const papers = {
  Loom: "2611.38107",
  MolGPF: "2612.00782",
  MolGPAO: "2611.33985",
};

const journalAndConferenceCount = 9;
const paperCount = String(
  journalAndConferenceCount + Object.keys(papers).length,
);

export const highlights = [
  {
    zh: {
      title: "Loom · 融合三维物理约束与量子校准的自演进逆向设计",
      meta: "第一作者预印本 · arXiv:2611.38107",
      summary:
        "用性质预测模型指导强化学习生成新分子时，最棘手的是“盲区刷分”与“跨尺度梯度干扰”：预测器在陌生骨架上容易误判高分，而把整分子奖励直接反向传播至 0.01 Å 原子坐标又会破坏平衡几何并诱发伪形式电荷。Loom 无需重训外部黑盒预测器，通过高斯过程可达性图谱（GPAtlas）区分“生成探索不足”与“预测器认知盲区”：在可信区间用 TopoGRPO 专注优化粗粒度元素与空间拓扑、由通用原子间势（DPA-4 / HyFF）独立蒸馏平衡坐标并做零位移价态对齐；对盲区新骨架则自动抽样送入量子化学（DFT）计算并以贝叶斯残差增量校准。在跨骨架 OE62 基准上将代理刷分缺口压缩 4.6×，经 PBE0/def2-TZVP 闭环迭代实现 4.4×–9.65× 盲测命中率增长。",
    },
    en: {
      title: "Loom · Physics-Grounded Self-Improving 3D Inverse Design",
      meta: "First-author preprint · arXiv:2611.38107",
      summary:
        "Steering molecular generators with property predictors via RL faces two traps: out-of-distribution surrogate blindspots trigger reward hacking, while propagating molecule-level rewards through 0.01 Å coordinates induces gradient interference and spurious formal charges. Without retraining external black-box predictors, Loom uses a heteroscedastic Gaussian-process reachability atlas (GPAtlas) to decouple generator under-exploration from predictor blindspots—running scale-decoupled TopoGRPO on coarse topology paired with MLIP (DPA-4 / HyFF) coordinate distillation in trusted regimes, while routing diverse blindspot scaffolds to outer-loop DFT calibration. Across scaffold-disjoint OE62, Loom narrows surrogate hacking gaps by 4.6× and delivers 4.4×–9.65× blind quantum hit growth.",
    },
    links: [
      {
        label: { zh: "arXiv 论文", en: "arXiv" },
        href: `https://arxiv.org/abs/${papers.Loom}`,
      },
      {
        label: { zh: "系统与插件详解", en: "System & plugin notes" },
        href: "/projects/loom",
      },
    ],
  },
  {
    zh: {
      title: "MolGPF · 覆盖全周期表 118 种元素与配位键的三维流匹配预训练模型",
      meta: "第一作者预印本 · arXiv:2612.00782",
      summary:
        "以往三维流匹配模型词表局限于十余种主族有机元素、缺乏过渡金属配位键（L→M），且每个下游任务需耗费数十至上百 GPU 小时从头训练。我们统一清洗五源 486 万个全原子平衡构象（涵盖 30 种过渡金属与 52.4 万条显式配位键），预训练纯 PyTorch SE(3) 等变连续-离散流模型 MolGPF，结合 34 维元素周期表物理特征双线性读出、保手性自适应 SO(3) Kabsch 对齐与 25 步无过冲求解器，并构建代数分解的 Q8_0 量化 Rust + WebGPU 端侧推理引擎（40.2M 模型仅 48.2 MB）。轻量 LoRA 微调解决了金属有机配合物从头训练的结构坍塌（合法率 5.5% → 76.8%，单连通率提升 39.3×，能隙误差降低 57.6%），在 QM9 条件生成上以 12×–24× 更低训练算力超越 6 模型 PropMolFlow 达 44.7%–61.2%。",
    },
    en: {
      title:
        "MolGPF · Periodic-Table-Wide 3D Generative Pre-trained Flow Model",
      meta: "First-author preprint · arXiv:2612.00782",
      summary:
        "Existing 3D flow models hard-code narrow main-group vocabularies, omit transition-metal dative bonds (L→M), and train each downstream task from scratch. Pretrained on a harmonized 4.86M-conformer corpus across organic and organometallic domains, MolGPF co-evolves 3D coordinates, all 118 elements, 11 charge states, and 6 bond classes (including 524k dative bonds) with a 34-D periodic-table bilinear readout, chirality-preserving SO(3) Kabsch coupling, an overshoot-free 25-step solver, and a quantized 48.2 MB Rust + WebGPU runtime. Parameter-efficient LoRA rescues transition-metal generation from collapse (5.5% → 76.8% valid, 39.3× connectivity, −57.6% gap error) and beats 6-model PropMolFlow on QM9 by 44.7%–61.2% at 12×–24× lower training compute.",
    },
    links: [
      {
        label: { zh: "arXiv 论文", en: "arXiv" },
        href: `https://arxiv.org/abs/${papers.MolGPF}`,
      },
      {
        label: { zh: "GitHub / PyPI", en: "GitHub / PyPI" },
        href: "https://github.com/ShangChien/molgpf",
      },
      {
        label: { zh: "模型对比笔记", en: "Architecture notes" },
        href: "/projects/3d-molecular-generation",
      },
    ],
  },
  {
    zh: {
      title: "MolGPAO · 无缝推测解码与接缝愈合的三维八叉树自回归生成",
      meta: "第一作者预印本 · arXiv:2611.33985",
      summary:
        "稠密全图扩散与流模型每步需计算 O(N²) 原子对张量，在大分子上延迟陡增；而稀疏八叉树自回归虽具备 O(N log N) 空间稀疏优势，却在分区交界处易产生 0.04–0.08 Å 坐标断层，且超七成算力消耗在精细叶节点补全上。MolGPAO 在不借助任何外部代理模型、强化学习或推理期力场弛豫的前提下，融合无尺度原子预算调制、“暂停-汇聚”两阶段推测解码漏斗（提前释放 75%–80% KV 显存）、防捷径等变多极矩过程评论家与亚毫秒级 SE(3) 接缝愈合网络。单次输出将 GEOM-Drugs 药用大分子无条件合法连通率提升 6.78× 至 86.2%，百原子解码较百步 FlowMol 提速 7.3×，并在 QM9 与 OE62 实时 PBE0/def2-TZVP 验证中分别以 362× 与 92.8× 更低训练算力超越 PropMolFlow、使真实量子命中率翻倍。",
    },
    en: {
      title: "MolGPAO · Seamless Speculative Autoregressive 3D Octrees",
      meta: "First-author preprint · arXiv:2611.33985",
      summary:
        "While sparse 3D octrees scale as O(N log N) versus O(N²) dense pair graphs in flow/diffusion models, unbonded octree generators suffer from octant-seam coordinate jumps and >70% leaf-dominated compute waste. Using zero external surrogates, zero RL, and zero inference-time MLIP calls, single-output MolGPAO unites scale-free atom-budget modulation, a pause-and-gather speculative pruning funnel (freeing 75%–80% of KV memory), an anti-shortcut equivariant multipole critic, and a sub-millisecond SE(3) seam-healing refiner. It lifts GEOM-Drugs valid-connected yield 6.78× to 86.2%, decodes 100-atom molecules up to 7.3× faster than FlowMol, and doubles live PBE0/def2-TZVP quantum hit yield on OE62 at 92.8× lower training compute.",
    },
    links: [
      {
        label: { zh: "arXiv 论文", en: "arXiv" },
        href: `https://arxiv.org/abs/${papers.MolGPAO}`,
      },
      {
        label: { zh: "GitHub / PyPI", en: "GitHub / PyPI" },
        href: "https://github.com/ShangChien/molgpao",
      },
      {
        label: { zh: "模型对比笔记", en: "Architecture notes" },
        href: "/projects/3d-molecular-generation",
      },
    ],
  },
];

export const profile = {
  zh: {
    homeTitle: "陈尚千",
    homeDescription:
      "陈尚千（Shangqian Chen）的研究与工程实践：涵盖三维分子生成基础模型（MolGPF、MolGPAO）、物理约束 GRPO 逆向设计（Loom）、Mol-Evo 云平台、科研多智能体、工业材料 GraphRAG 与 Molio 分子编辑器。",
    name: "陈尚千",
    subtitle: "算法原型开发工程师 · 深势科技（DP Technology）",
    intro:
      "我研究三维分子性质预测与生成模型，并构建面向药物和材料发现的智能研发平台。",
    summary:
      "从分子结构预测性质已是成熟范式；反过来，给定前线轨道能级、成药性或合成可及性等目标指标，怎样直接生成稳定、无奇异形式电荷且可合成的三维分子？围绕这一逆向设计主线，我研发了覆盖全周期表 118 种元素的流匹配基座 MolGPF、基于推测解码的稀疏八叉树模型 MolGPAO，并在 Loom 中把性质预测、通用原子间势与量子化学计算编织成自演进闭环——在可信区间用拓扑 GRPO 优化分子骨架，对陌生骨架则主动触发量子计算消除认知盲区。",
    philosophy:
      "在算法研究之外，我同样注重把模型能力沉淀为高可靠的产品与开源基础设施：从纯 Rust/WebGPU 端侧推理套件、Mol-Evo 一站式云工作台、PostgreSQL + RDKit 结构检索服务，到模型无关的多智能体编排库 Ordin、面向锂电产线的跨文档 GraphRAG，以及纯浏览器离线批量提取文献结构式的 Molio 分子画板。",
    actions: {
      resume: "在线简历与 PDF",
      projects: "项目深度笔记",
      blog: "技术文章",
      fullExperience: "查看完整履历与论文专利",
    },
    stats: [
      {
        value: paperCount,
        label: "学术论文（含 3 篇一作三维生成与逆向设计预印本）",
      },
      { value: "10", label: "公开或授权专利（含华为联合发明及外观设计）" },
      { value: "6+", label: "主导或核心落地的科研云平台、端侧引擎与开源工具" },
    ],
    highlightsHeading: "近期核心研究",
    projectHeading: "科研软件、端侧引擎与平台系统",
    capabilityHeading: "技术与工程栈",
    deliveryHeading: "产品矩阵与企业交付",
    writingHeading: "近期技术笔记",
    viewAllProjects: "全部项目笔记",
    viewAllPosts: "全部技术文章",
    contactHeading: "联系与交流",
    delivery:
      "在深势科技期间，我除主导 Mol-Evo（Uni-QSAR v2）与分子结构检索底座外，还深度参与了 ADMET（成药性评估）、Uni-PK（药代动力学模拟）、ToxScan（毒性风险筛查）和 NMR-Solver（核磁谱图辅助解析）等核心产品研发，并落地了 Bohr 光子计量计费、硬件绑定加密授权、OIDC/Logto 多租户权限体系与企业私有化部署，服务多家头部药企、新能源化工龙头及高校院所。",
    contact:
      "欢迎就三维分子生成与逆向设计、计算化学与机器学习势、科研多智能体与工业 GraphRAG，以及 AI4S 研发平台工程展开交流。",
    platformProjects: [
      {
        name: "Loom 分子织造 · 端侧套件与 DSH 插件",
        href: "/projects/loom",
        description:
          "基于 Rust + WebGPU / WASM 构建 11 模块端侧推理与对齐引擎 molgen-rs 及 DeepSeek Harness 插件，支持本机五折骨架交叉验证建模、TopoGRPO 条件微调、力场弛豫与三维构象交互比对。",
        tags: ["TopoGRPO", "Rust / WebGPU", "主动校准"],
      },
      {
        name: "MolGPF & MolGPAO · 三维分子生成基座",
        href: "/projects/3d-molecular-generation",
        description:
          "两条互补三维生成路线：486 万构象预训练的 118 元素配位键流模型 MolGPF，以及两阶段推测解码 + 亚毫秒接缝愈合的稀疏八叉树模型 MolGPAO，均开源独立 Python 包与量化权重。",
        tags: ["SE(3) 流匹配", "八叉树推测解码", "开源模型"],
      },
      {
        name: "Mol-Evo · 性质预测与生成云工作台",
        href: "/projects/mol-evo",
        description:
          "串联浏览器 RDKit WASM 即时校验、大文件分片流式入库、QSAR 自动建模与跨代连续微调、FunMG 参考分子生成、多模型批量打分与基团归因，并通过 MCP 向智能体开放同权接口。",
        tags: ["Uni-QSAR v2", "谱系追溯", "MCP 工具"],
      },
      {
        name: "Ordin 多智能体与工业材料 GraphRAG",
        href: "/projects/research-agents",
        description:
          "设计支持 Task DAG 并发调度与在途原子重规划的编排库 Ordin；针对锂电制造台账与 SOP，融合宽表行级摘要、Milvus 向量与 Neo4j 多跳图谱，实现从异常批次到原文图表条款的可核验溯源。",
        tags: ["DAG 编排", "Milvus + Neo4j", "跨表证据溯源"],
      },
      {
        name: "Molio · 无限画布分子编辑器与 PDF 批量 OCR",
        href: "/projects/molio",
        description:
          "以 RDKit WASM 为化学权威的无头编辑内核，跨 Web/PWA、Tauri 桌面与 Office 加载项共享渲染计划；纯浏览器端通过版面引导分块调度 MolDet + MolParser 离线批量提取论文专利结构式。",
        tags: ["RDKit WASM", "MolParser ONNX", "跨宿主内核"],
      },
      {
        name: "PostgreSQL + RDKit 结构检索与药物研发矩阵",
        href: "/projects/rdkit-postgres-lab",
        description:
          "构建保留原始结构与版本化指纹审计链的企业级分子检索服务（相似度、子结构、SMARTS），并支撑 ADMET、Uni-PK、ToxScan、NMR-Solver 等平台产品的工程落地与私有化交付。",
        tags: ["PostgreSQL", "RDKit 指纹索引", "AI 药物平台"],
      },
    ],
    capabilities: [
      "三维生成（流匹配 / 八叉树）与 GRPO 强化学习",
      "机器学习势（DPA-4 / HyFF）与 DFT 主动校准",
      "Rust、WebGPU / WebAssembly 端侧量化推理",
      "PostgreSQL + RDKit 百万级分子结构检索",
      "多智能体 DAG 编排、MCP 与工业多跳 GraphRAG",
      "FastAPI、Vue 3、多租户鉴权与企业私有化交付",
    ],
    customers: ["华东医药", "仁和益康", "隆基绿能", "万华化学", "首都医科大学"],
  },
  en: {
    homeTitle: "Shangqian Chen (陈尚千)",
    homeDescription:
      "Shangqian Chen’s research and engineering on 3D molecular foundation models (MolGPF, MolGPAO), physics-grounded GRPO inverse design (Loom), Mol-Evo cloud workbench, research agents, industrial GraphRAG, and Molio.",
    name: "Shangqian Chen",
    subtitle: "Algorithm Prototyping Engineer · DP Technology (陈尚千)",
    intro:
      "I build 3D molecular property predictors, generative foundation models, and end-to-end discovery platforms for drugs and functional materials.",
    summary:
      "Predicting molecular properties from structure is well established—but given target frontier orbital energies, druggability, or synthetic constraints, how can we directly generate low-strain, closed-shell, synthesizable 3D molecules? To tackle this inverse design problem, I developed MolGPF (a 118-element periodic-table-wide 3D flow model) and MolGPAO (a sparse 3D octree generator with seamless speculative decoding), and built Loom to weave property predictors, universal interatomic potentials, and quantum-chemical DFT calibration into a self-improving loop—steering molecular topology via TopoGRPO while actively recalibrating surrogate blindspots.",
    philosophy:
      "Alongside model research, I turn scientific algorithms into dependable software and production infrastructure: spanning a quantized Rust/WebGPU edge suite (molgen-rs), the Mol-Evo cloud discovery workbench, PostgreSQL + RDKit chemical search, the Ordin multi-agent DAG orchestrator, multi-hop industrial GraphRAG for materials manufacturing, and the Molio infinite-canvas molecular editor with client-side batch PDF OCR.",
    actions: {
      resume: "Resume & PDF",
      projects: "Project deep dives",
      blog: "Technical writing",
      fullExperience: "Full resume, publications & patents",
    },
    stats: [
      {
        value: paperCount,
        label:
          "research papers, including 3 first-author 3D generation preprints",
      },
      {
        value: "10",
        label: "published or granted invention and design patents",
      },
      {
        value: "6+",
        label:
          "production discovery platforms, edge engines & open-source tools",
      },
    ],
    highlightsHeading: "Core Research Highlights",
    projectHeading: "Platforms, Edge Engines & Research Tools",
    capabilityHeading: "Engineering Stack",
    deliveryHeading: "Product Suite & Enterprise Delivery",
    writingHeading: "Technical Writing",
    viewAllProjects: "All project notes",
    viewAllPosts: "All posts",
    contactHeading: "Contact",
    delivery:
      "At DP Technology, beyond architecting Mol-Evo (Uni-QSAR v2) and enterprise molecular search, I contributed core capabilities to ADMET, Uni-PK, ToxScan, and NMR-Solver, and built commercial infrastructure spanning Bohr photon metering, hardware-bound cryptographic licensing, OIDC/Logto multi-tenancy, and on-premises deployments for leading pharmaceutical, energy, chemical, and academic institutions.",
    contact:
      "I welcome discussions on 3D molecular generation and inverse design, machine-learning interatomic potentials, scientific multi-agent and GraphRAG systems, and AI-for-Science platform engineering.",
    platformProjects: [
      {
        name: "Loom · Edge Engine & DeepSeek Harness Plugin",
        href: "/projects/loom",
        description:
          "An 11-crate Rust + WebGPU / WASM inference and alignment suite (molgen-rs) powering @shangchien/dsh-plugin-loom for local 5-fold scaffold-CV modeling, TopoGRPO alignment, MLIP relaxation, and 3D conformer inspection.",
        tags: ["TopoGRPO", "Rust / WebGPU", "Active DFT Calibration"],
      },
      {
        name: "MolGPF & MolGPAO · 3D Generative Foundation Models",
        href: "/projects/3d-molecular-generation",
        description:
          "Two complementary 3D generative paradigms: MolGPF (4.86M-conformer 118-element dative-bond SE(3) flow model) and MolGPAO (pause-and-gather speculative octrees with sub-ms seam healing), released as standalone Python and quantized runtimes.",
        tags: ["SE(3) Flow", "Speculative Octrees", "Open Weights"],
      },
      {
        name: "Mol-Evo · Unified QSAR & Generation Cloud Workbench",
        href: "/projects/mol-evo",
        description:
          "Connects browser RDKit WASM validation, streaming multipart ingestion, automated QSAR & parent-tracked fine-tuning, FunMG reference generation, multi-model batch screening, fragment attribution, and permission-scoped MCP tools.",
        tags: ["Uni-QSAR v2", "Lineage Ledger", "MCP"],
      },
      {
        name: "Ordin Multi-Agent Engine & Industrial GraphRAG",
        href: "/projects/research-agents",
        description:
          "Model-agnostic Python Task-DAG orchestration with atomic mid-flight replanning (Ordin), paired with a PostgreSQL + Milvus + Neo4j GraphRAG engine tracing anomalous material batches across BOM/COA wide tables to SOP redline clauses.",
        tags: ["DAG Orchestration", "Milvus + Neo4j", "Evidence Traceability"],
      },
      {
        name: "Molio · Infinite-Canvas Editor & Browser Batch PDF OCR",
        href: "/projects/molio",
        description:
          "Headless RDKit WASM chemical editing core shared across Web/PWA, Tauri desktop, and Office Add-ins, with zero-upload layout-guided MolDet + KV-cached MolParser ONNX pipelines for multi-page paper and patent structure extraction.",
        tags: ["RDKit WASM", "MolParser ONNX", "Cross-Host Core"],
      },
      {
        name: "PostgreSQL + RDKit Search & Drug Discovery Suite",
        href: "/projects/rdkit-postgres-lab",
        description:
          "Enterprise compound registration and versioned fingerprint search (similarity, substructure, SMARTS), alongside full-stack productization for ADMET, Uni-PK, ToxScan, and NMR-Solver.",
        tags: ["PostgreSQL", "RDKit Search", "AI Drug Platforms"],
      },
    ],
    capabilities: [
      "3D Generation (Flow / Octrees) & GRPO Alignment",
      "Universal MLIPs (DPA-4 / HyFF) & Active DFT Loops",
      "Quantized Rust, WebGPU & WebAssembly Runtimes",
      "Million-Scale PostgreSQL + RDKit Chemical Search",
      "Multi-Agent DAG Orchestration, MCP & GraphRAG",
      "FastAPI, Vue 3, Multi-Tenancy & On-Premises Delivery",
    ],
    customers: [
      "Huadong Medicine",
      "Renhe Yikang",
      "LONGi Green Energy",
      "Wanhua Chemical",
      "Capital Medical University",
    ],
  },
} satisfies Record<Locale, unknown>;
