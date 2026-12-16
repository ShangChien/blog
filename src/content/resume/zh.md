---
title: 陈尚千
description: 陈尚千（Shangqian Chen）的个人简历，涵盖三维分子生成（MolGPF、MolGPAO）、物理约束 GRPO 逆向设计（Loom）、Mol-Evo 分子设计云平台、多智能体与工业材料 GraphRAG、Molio 分子编辑器及化学信息学工程实践。
locale: zh
pdf: /resume.pdf
---

# 陈尚千

[hi@emm.sh](mailto:hi@emm.sh) · [github.com/ShangChien](https://github.com/ShangChien) · 论文署名 **Shangqian Chen**

## 个人简介

深势科技算法原型开发工程师，兼具 **三维分子基础模型研究** 与 **AI for Science 全栈平台工程落地** 经验。

- **算法与模型研究**：围绕“如何根据目标性质逆向设计真实可合成的三维分子”，以第一作者完成 **MolGPF**（覆盖全周期表 118 种元素与配位键的三维流匹配预训练模型）、**MolGPAO**（基于推测解码与接缝愈合的稀疏八叉树三维自回归模型）和 **Loom**（融合三维物理势函数、拓扑 GRPO 强化学习与量子化学主动校准的自演进逆向设计框架）三篇研究论文，累计发表学术论文 12 篇（含预印本），公开或授权专利 10 项。
- **系统与产品落地**：具备从 Rust/WebGPU 端侧推理引擎、Python 异步计算服务、PostgreSQL + RDKit 分子结构检索库、多智能体编排与工业 GraphRAG，到 Vue 3/WASM 科研交互界面及企业私有化交付的完整闭环能力，支撑多家头部药企、新能源化工企业与高校落地。

## 工作经历

### 深势科技（DP Technology）· 算法原型开发工程师 ｜ 2024.04 至今

贯穿“算法原型验证 → 高性能推理与数据底座 → 云平台产品化 → 头部客户私有化交付”全链路，主导或核心参与多项分子研发平台与开源基础设施建设：

- **三维分子生成与闭环逆向设计研发**：主导 MolGPF、MolGPAO 与 Loom 算法体系及跨平台 Rust/WebGPU 端侧套件（`molgen-rs`）研发，解决逆向设计中的性质代理模型“盲区刷分（Reward Hacking）”、无键点云跨尺度梯度干扰及奇异形式电荷问题，形成可本地硬件加速运行的建模、微调与三维构象评估工具链。
- **分子研发云平台与 AI 药物/化学产品矩阵**：负责 Mol-Evo（Uni-QSAR v2）一站式分子性质预测与生成云工作台的核心架构与全栈研发；深度参与 ADMET（成药性评估）、Uni-PK（药代动力学浓度-时间曲线模拟）、ToxScan（早期毒性风险筛查）与 NMR-Solver（核磁谱图辅助结构解析）的产品化迭代，并以受会话权限约束的 MCP 服务向智能体开放平台计算能力。
- **化学信息学检索、科研智能体与知识溯源底座**：基于 PostgreSQL + RDKit 构建企业级分子结构检索与化合物管理服务，支持百万级分子标准化、版本化指纹索引、相似度、子结构及复杂 SMARTS 特征查询；设计模型无关多智能体编排库 Ordin、面向锂电与新材料制造的跨文档多跳 GraphRAG 检索服务，以及跨宿主二维分子编辑器与浏览器批量 OCR 工具 Molio。
- **商业化基础设施与重点客户交付**：建设 Bohr 光子计量计费、硬件绑定加密租约与 VIP License 许可授权、OIDC/Logto 多租户身份鉴权体系；协调算法、工程与交付团队完成技术验证与私有化部署，服务 **华东医药**、**仁和益康**、**隆基绿能**、**万华化学**、**首都医科大学** 等药企、材料龙头与科研院所。

## 代表项目

### Loom 分子织造 · 闭环三维分子逆向设计与端侧引擎（`ai-loom` / `molgen-rs` / `@shangchien/dsh-plugin-loom`）

- **问题背景**：用性质预测模型指导生成模型设计新分子时，预测器在未见过的分子骨架上极易估分失真，导致强化学习钻漏洞“刷出”高应力或无法合成的伪高分结构；同时，把整分子奖励直接反向传播到 0.01 Å 原子坐标会引发跨尺度梯度冲突，并在约 15%–39% 的点云结构上诱发伪两性离子等错误形式电荷。
- **思路与方法**：提出无需重训外部黑盒预测器的四层可组合架构。用异方差高斯过程可达性图谱（GPAtlas）将“生成探索不足”与“预测器认知盲区”正交分离：在可信区间内，用尺度解耦的拓扑组相对策略优化（TopoGRPO）仅更新元素选择与粗粒度空间拓扑，再由通用机器学习势（DPA-4 / HyFF）独立蒸馏平衡态精细坐标并执行零重原子位移价态对齐；对高不确定性的新骨架，按 Murcko 骨架多样性抽样并经力场弛豫后交由量子化学（DFT）计算，用 29 维零重训贝叶斯残差包装器增量收缩盲区。工程上以 Rust + WebGPU / WASM 构建 11 模块端侧套件 `molgen-rs` 与 DeepSeek Harness 插件，支持本机五折骨架交叉验证建模、条件对齐与三维构象对比。
- **落地效果**：在跨骨架 OE62 基准上将代理刷分缺口收窄 **4.6×**，彻底消除伪两性离子且重原子零位移；经离线与实时 PBE0/def2-TZVP 闭环校准实现 **4.4×–9.65×** 盲测命中率增长，稀疏八叉树织造在盲测质量与量子命中率上超越算力开销高 **21.6×** 的流匹配基线。

### Mol-Evo（Uni-QSAR v2）· 分子性质预测与生成一站式云平台

- **问题背景**：药物与材料团队在多轮构效关系（QSAR）迭代中，数据清洗、模型连续微调、候选分子生成与多指标打分常割裂在不同脚本中，既难处理大体积分子表，也无法精确追溯“某批候选分子出自哪版数据与哪代父模型”。
- **思路与方法**：重构多租户工作流控制平面与交互工作台（Vue 3 + FastAPI + PostgreSQL + 对象存储 + 容器化计算沙箱）。浏览器端在 Web Worker 中用 RDKit WASM 即时校验预览 ≤ 250 MiB 的 CSV/SDF，超限文件自动切换分片断点续传与后端逐块流式校验；将数据集版本、自动化 QSAR 训练、保留父模型谱系的连续微调、FunMG 参考结构分子生成、多模型批量预测及基团贡献归因纳入统一血缘账本；设计冻结输出快照的后台异步分卷导出队列与幂等计费账本，并通过继承用户权限的 MCP 服务实现网页端与智能体同权调用。
- **落地效果**：打通“文献或实验表输入 → 建模与多代微调 → 生成与多模型筛选 → 结构解释与归档导出”的可复现闭环，通过 **十万至百万行级** 分子吞吐基准、跨代张量一致性校验及多通道企业身份（OIDC/Logto/Bohrium）完整回归验收。

### 工业材料研发 GraphRAG · 跨文档多跳证据溯源系统

- **问题背景**：在锂电与新材料研发制造场景中，排查一批异常材料需跨产线物料清单（BOM）、批次检验台账（COA）、窑炉/粉碎工艺记录与 SOP 质量红线规程交叉求证。常规向量检索既容易漏掉结晶水/非整比化学式（如 `LiOH·H2O`、`Ni0.83Co0.11Mn0.06(OH)2`）和跨页 15+ 列宽表行列对应关系，也无法跨多份文档完成多跳责任与机理追溯。
- **思路与方法**：构建融合 PostgreSQL、Milvus、Neo4j 与对象存储（RustFS）的原语化解析与检索服务。入库侧采用 Redis BullMQ“全局限流提交 → 时间轮非阻塞轮询 → 并发削峰入库”三阶段异步管线与乐观状态栅栏（终态失败四端自动补偿回滚），将多级表头及跨页续表展平为行级键值摘要（Row-KV Digest）、将规章制度按条款与子款原子聚合，并做冷热分层归档；图谱侧结合 < 15 ms/篇 的确定性台账实体抽取（含产线设备别名归一）与按需大模型因果三元组增强；检索侧融合化学式/国标精准分词全文检索、非对称向量检索与 1–4 跳图谱扩展重排，严格执行 `kbIds ∪ fileIds` 权限并集与空集短路契约。
- **落地效果**：单篇文档在 PostgreSQL 中的冷数据体积缩减 **> 99%**，支持从异常批次一键追溯“原料批号 → 加工设备 → SOP 红线条款”，并精确返回可核对的原始 PDF 页码、宽表数据行及 200-DPI 裁剪插图/电镜图证据。

### Ordin · 模型中立的多智能体任务编排引擎

- **问题背景**：复杂科研调研往往需要并行拆解文献检索、表格核查与工具计算，并在发现新证据时及时掉头；但主流 Agent 框架常把特定模型接口、数据库存储与智能体指令绑死，难以在运行中途干净地取消过时任务并重排计划。
- **思路与方法**：设计模型无关、单进程生命周期的 Python 编排库（`pip install ordin`）。根主控与子 Agent 共享同一套 `Agent` 类型与 `AgentLifecycle` 多轮“上下文—模型—工具—产物”循环，将模型供应商、持久化后端、对象存储与事件总线彻底剥离至运行时容器；主控通过受控工具构建有向无环任务图（Task DAG）按依赖并发调度子 Agent，支持等待首个可用结果或全量结果汇聚，并可在检查中间产物后协作取消在途分支、原子修订执行计划（Plan Revision）。
- **落地效果**：以精简统一的抽象覆盖单轮直答与多分支动态科研调查，全链路模型调用、结构化输出与文件产物均具备确定性事件流追踪与故障恢复语义。

### [Molio](https://molio.hal9k.one/) · 跨宿主无限画布分子编辑器与浏览器端批量 OCR

- **问题背景**：化学研究人员从论文或专利 PDF 整理分子库时，传统单画框分子编辑器难以排布多步反应路线与混合批注，而在线结构式 OCR 既需上传本地文档，又缺少逐图人工比对与撤销回退的编辑闭环。
- **思路与方法**：独立研发以 RDKit WebAssembly 为唯一化学语义权威的无头编辑内核（`EditorSession`），由同一套渲染计划同时驱动 Canvas2D 无限画布与 SVG/PNG 导出，跨 Web/PWA、Tauri 桌面端与 Office 加载项共享核心，支持反应路线、草稿自动恢复与 SMILES/MOL/SDF/CDXML 文件交换。在纯浏览器端构建双 Worker 离线视觉识别流：PDF.js 离屏渲染提取页面矢量与图像版面范围，引导自适应重叠分块调用 MolDet 检测分子区域，再经带增量 KV Cache 的 MolParser（ONNX WebGPU/WASM）解码为 E-SMILES，保留原图裁图供人工对照修正后原子写入画布，并直连 Mol-Evo 清洗去重建库。
- **落地效果**：文档零上传即可在浏览器本地完成百兆级多页文献结构式批量提取；版面引导分块在 11 页多分子论文基准上将检测调用从 **143 次压缩至 28 次** 且零漏检（Apple M5 上端到端耗时在 WebGPU 下由 **11.8s 降至 7.0s**，WASM 下由 **57.4s 降至 18.5s**）。

## 核心技术与教育背景

- **三维分子生成与科学机器学习**：PyTorch、SE(3) 等变流匹配、三维八叉树自回归、推测解码、GRPO / 强化学习后训练、高斯过程不确定度校准、机器学习原子间势（DPA-4 / HyFF）、量子化学计算（DFT / GPU4PySCF）。
- **化学信息学与后端数据系统**：Python、FastAPI、RDKit、PostgreSQL（分子指纹索引与结构检索）、Milvus、Neo4j、Redis BullMQ、异步任务编排、多智能体架构（Ordin）、MCP 工具协议、OIDC/Logto 多租户与私有化交付。
- **端侧推理与跨平台科研前端**：Rust、WebGPU（`wgpu`）、WebAssembly、ONNX Runtime Web、Vue 3、TypeScript、Canvas2D / SVG 化学图形渲染、Tauri 与 Office Add-in。
- **苏州大学** · 材料科学与工程硕士 ｜ 2018.09 – 2021.06（计算材料学、密度泛函理论、多尺度模拟与机器学习）
- **盐城工学院** · 新能源材料与器件学士 ｜ 2014.09 – 2018.06（固体物理、半导体物理、物理化学与新能源材料）

## 第一作者预印本

### [MolGPF: A Periodic-Table-Wide Generative Pre-trained Flow Model for 3D Molecules](https://arxiv.org/abs/2612.00782)

**Shangqian Chen**, Guojiang Zhao, Jiawen Wang, Jiankun Wang, Hongshuai Wang, Zhifeng Gao, Linfeng Zhang  
arXiv:2612.00782 · 2026-12 · [GitHub / PyPI (`molgpf`)](https://github.com/ShangChien/molgpf)

针对现有三维流匹配模型局限于少数主族元素、缺失金属配位键且下游任务需高成本从头训练的问题，整合五源 **486 万** 个全原子平衡构象，预训练覆盖元素周期表 **全部 118 种元素**、11 种形式电荷（−4 至 +6）及显式配位键（L→M）的纯 PyTorch SE(3) 等变连续-离散流模型。提出 34 维周期表物理特征双线性读出头、保手性自适应尺寸 SO(3) Kabsch 耦合与 25 步无过冲 α 空间求解器，配套 `Q8_0` 量化纯 Rust + WebGPU 端侧引擎（前向 FLOPs 降低 31.5%–34.9%，40.2M 模型压缩至 48.2 MB）。实验在 4.23M 至 40.19M 参数间确立全化学域严格单调缩放定律；轻量 LoRA 微调解决了过渡金属配合物从头训练的结构坍塌（合法率 5.5% → 76.8%，单连通率提升 **39.3×**，能隙误差降低 **57.6%**），并在 QM9 条件生成上以 **12×–24×** 更低训练算力超越 6 模型 PropMolFlow 达 **44.7%–61.2%**。

### [Weaving 3D Physics and Property Models on a Self-Improving Molecular Loom](https://arxiv.org/abs/2611.38107)

**Shangqian Chen**, Guojiang Zhao, Yu Zeng, Xinye Li, Hongshuai Wang, Zhifeng Gao, Linfeng Zhang  
arXiv:2611.38107 · 2026-11 · PyPI (`ai-loom`)

针对分子逆向设计中异构黑盒性质模型难以联合重训、分布外盲区诱发强化学习刷分以及点云跨尺度梯度干扰三大难题，提出可组合自演进逆向设计平台 **Loom**。通过声明式评论家总线免重训挂载三维可微网络、黑盒 QSAR 集成、药化规则与热插拔通用势函数（DPA-4 / HyFF）；利用异方差高斯过程图谱（GPAtlas）正交解耦生成离散度与校准不确定度，在可信区运行零 DFT 开销的尺度解耦 TopoGRPO 与独立平衡坐标蒸馏，在盲区按骨架多样性采集样本经力场弛豫送入量子化学（DFT）计算，并以零重训贝叶斯残差包装器闭环收缩盲区。在跨骨架 OE62 基准上将代理刷分缺口压缩 **4.6×**、零位移消除伪两性离子，跨离线与实时 PBE0/def2-TZVP 轮次取得 **4.4×–9.65×** 盲测命中率增长。

### [MolGPAO: Molecular Generative Pre-trained Autoregressive Octrees with Seamless Speculative Decoding](https://arxiv.org/abs/2611.33985)

**Shangqian Chen**, Guojiang Zhao, Zheng Cheng, Jiankun Wang, Hongshuai Wang, Zhifeng Gao, Linfeng Zhang  
arXiv:2611.33985 · 2026-11 · [GitHub / PyPI (`molgpao`)](https://github.com/ShangChien/molgpao)

针对稀疏三维八叉树自回归生成（O(N log N) 复杂度）中分区边界坐标跳变、叶节点算力浪费（> 70% FLOPs）及内置过程评论家“目标捷径坍塌”问题，提出零外部代理、零强化学习、零推理期力场调用的单次输出三维生成架构 **MolGPAO**。结合无尺度原子预算调制、“暂停-汇聚”两阶段推测解码漏斗（提前释放 75%–80% KV 显存）、纯几何对比组监督的等变多极矩过程评论家，以及亚毫秒级 SE(3) 分区接缝愈合网络与零位移价态调和器。在 GEOM-Drugs 药用大分子无条件生成中将合法连通率提升 **6.78×** 至 **86.2%**，百原子结构解码较百步 FlowMol 提速 **7.3×**；在 QM9 与 OE62 实时 PBE0/def2-TZVP 验证中，分别以 **362×** 与 **92.8×** 更低的训练算力超越 PropMolFlow 并使真实量子命中率翻倍。

## 期刊与会议论文

| 时间    | 论文                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-03 | Cui, Y.; Ji, X.; Guo, W.; **Chen, S.**; Shen, T.; Chen, L.; Ke, G.; Jin, C.; Gao, Z.; Sun, W. **Toward Generalizable Data-Driven Pharmacokinetics with Interpretable Neural ODEs.** _Journal of Chemical Information and Modeling_, 2026, 66(5), 2640-2650. [DOI 10.1021/acs.jcim.5c02924](https://doi.org/10.1021/acs.jcim.5c02924).                                                                                                  |
| 2025-10 | Zhao, G.; Ou, Q.; Zhao, Z.; **Chen, S.**; Lin, H.; Ji, X.; Wang, Z.; Wang, H.; Cai, H.; Wu, L.; Lu, S.; Yang, F.; Wen, Y.; Zhang, Y.; Ma, H.; Gao, Z.; Cheng, Z.; E, W. **Virtual characterization via knowledge-enhanced representation learning: from organic conjugated molecules to devices.** _npj Computational Materials_, 2025, 11, Article 308. [DOI 10.1038/s41524-025-01788-y](https://doi.org/10.1038/s41524-025-01788-y). |
| 2025-10 | Fang, X.; Wang, J.; Cai, X.; **Chen, S.**; Yang, S.; Tao, H.; Wang, N.; Yao, L.; Zhang, L.; Ke, G. **MolParser: End-to-end Visual Recognition of Molecule Structures in the Wild.** In _Proceedings of the IEEE/CVF International Conference on Computer Vision (ICCV)_, 2025, pp. 24528-24538. [arXiv:2411.11098](https://arxiv.org/abs/2411.11098).                                                                                  |
| 2025-07 | Zhao, G.; Hu, T.; Zhang, Y.; Wang, H.; Wu, L.; Lu, S.; Yang, F.; **Chen, S.**; Gao, Z.; Wang, X.; Cheng, Z. **Data-Driven Parametrization of All-Atom Force Fields for Organic Semiconductors.** _Journal of Chemical Information and Modeling_, 2025, 65(14), 7632-7638. [DOI 10.1021/acs.jcim.5c00291](https://doi.org/10.1021/acs.jcim.5c00291).                                                                                    |
| 2025-07 | Ou, Q.; Wang, H.; Zhuang, M.; **Chen, S.**; Liu, L.; Wang, N.; Gao, Z. **High-accuracy physical property prediction for pure organics via molecular representation learning: bridging data to discovery.** _npj Computational Materials_, 2025, 11, Article 224. [DOI 10.1038/s41524-025-01720-4](https://doi.org/10.1038/s41524-025-01720-4).                                                                                         |
| 2022-11 | Wang, J.; **Chen, S.**; Yang, Y.; Yu, Y.; Dong, H.; Li, Y. **Bulk structure of Si₂BN predicted by computational approaches.** _Diamond and Related Materials_, 2022, 130, 109530. [DOI 10.1016/j.diamond.2022.109530](https://doi.org/10.1016/j.diamond.2022.109530).                                                                                                                                                                  |
| 2021-12 | Zheng, F.; Ji, Y.; Dong, H.; Liu, C.; **Chen, S.**; Li, Y. **Edge Effect Promotes Graphene-Confining Single-Atom Co-N₄ and Rh-N₄ for Bifunctional Oxygen Electrocatalysis.** _The Journal of Physical Chemistry C_, 2022, 126(1). [DOI 10.1021/acs.jpcc.1c07691](https://doi.org/10.1021/acs.jpcc.1c07691).                                                                                                                            |
| 2021-05 | **Chen, S.**; Zheng, F.; Feng, J.; Dong, H.; Li, Y. **Theoretical study on single-side fluorinated graphene for lithium storage.** _Applied Surface Science_, 2021, 560, 150033. [DOI 10.1016/j.apsusc.2021.150033](https://doi.org/10.1016/j.apsusc.2021.150033).                                                                                                                                                                     |
| 2017-02 | Yue, L.; Pan, X.; **Chen, S.**; Song, J.; Liu, C.; Luo, G.; Guan, R.; Zhang, W. **High lithium storage capacity achieved by regulating monodisperse C/In₂O₃ nanosheet composite with double phases.** _Materials Chemistry and Physics_, 2017, 193, 89-98. [DOI 10.1016/j.matchemphys.2017.02.020](https://doi.org/10.1016/j.matchemphys.2017.02.020).                                                                                 |

## 发明与外观设计专利

| 公开/公告日 | 专利号           | 名称                                               | 申请人/专利权人                            | 发明人/设计人                                                    |
| ----------- | ---------------- | -------------------------------------------------- | ------------------------------------------ | ---------------------------------------------------------------- |
| 2026-03-10  | **CN309838456S** | 电子设备的定量构效分析预测图形用户界面             | 北京深势科技股份有限公司                   | 靳鹏、吉小洪、**陈尚千**、崔亚宁、汪鸿帅、高志锋、张林峰、孙伟杰 |
| 2025-09-23  | **CN117327106B** | 一种含硼有机化合物及包含其的有机电致发光器件       | 江苏三月科技股份有限公司                   | **陈尚千**、张富光、侯美慧、曹旭东                               |
| 2025-05-30  | **CN118206574B** | 一种含硼有机化合物及其制备的有机电致发光器件       | 华为技术有限公司；江苏三月科技股份有限公司 | 曹旭东、战鸽、吴江、梁啸、**陈尚千**、段炼                       |
| 2025-04-04  | **CN118084952B** | 一种含硼有机化合物及其制备的有机电致发光器件       | 江苏三月科技股份有限公司                   | **陈尚千**、曹旭东、段炼                                         |
| 2025-03-28  | **CN119708023A** | 一种含硼共振型有机化合物及包含其的有机电致发光器件 | 江苏三月科技股份有限公司                   | **陈尚千**                                                       |
| 2024-06-18  | **CN118206575A** | 一种含硼有机化合物及其制备的有机电致发光器件       | 华为技术有限公司；江苏三月科技股份有限公司 | 曹旭东、梁啸、战鸽、**陈尚千**、吴江、段炼                       |
| 2023-06-30  | **CN116354943A** | 一种含三嗪和二苯并五元环类结构的化合物及其应用     | 江苏三月科技股份有限公司                   | **陈尚千**、桑生龙、曹旭东                                       |
| 2023-02-24  | **CN115710265A** | 一种芳胺类有机化合物及其应用                       | 江苏三月科技股份有限公司                   | **陈尚千**、唐丹丹、崔明                                         |
| 2019-01-08  | **CN106281313B** | 一种硅酸盐荧光粉及其制备方法和应用                 | 盐城工学院                                 | 关荣锋、张金鹏、池宪虎、邵荣、王家亮、**陈尚千**、赵源、李宇     |
| 2016-11-09  | **CN106077704A** | 一种超长银纳米线及其制备方法和应用                 | 盐城工学院                                 | 关荣锋、张金鹏、池宪虎、邵荣、王家亮、**陈尚千**、赵源、李宇     |
