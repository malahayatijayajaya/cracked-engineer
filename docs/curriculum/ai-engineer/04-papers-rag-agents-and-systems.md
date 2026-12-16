# Part 4 — Verified AI Engineering, RAG, Agents, Inference Systems, Evaluation, Safety, Interpretability & ML Systems Papers

> **Total Verified Entries:** 34 (10 RAG/Retrieval/Long-Context/Memory + 9 AI Agents/Tool Use/SWE AI + 13 Inference/Compression/Evals/Safety/Interpretability/ML Systems + 2 Bonus 2025 Surveys)
> **Verification Protocol:** Every URL below was discovered via `tavily_search` (`advanced`) and extracted directly via `tavily_extract` (`0` unverified or failed URLs included). Zero overlap with Part 3 core LLM pretraining/alignment/CoT papers.

---

## Section 1: RAG, Retrieval, Long-Context & Memory (10 Papers)

1. **Title**: Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks
   - **Author/Org & Year/Venue**: Patrick Lewis, Ethan Perez, Aleksandra Piktus, Fabio Petroni, Vladimir Karpukhin, Naman Goyal, Heinrich Küttler, Mike Lewis, Wen-tau Yih, Tim Rocktäschel, Sebastian Riedel, Douwe Kiela — NeurIPS 2020 (Advances in Neural Information Processing Systems 33)
   - **URL**: `https://proceedings.neurips.cc/paper/2020/hash/6b493230205f780e1bc26945df7481e5-Abstract.html` (also verified `https://arxiv.org/abs/2005.11401`)
   - **Level / Category / Cost or License**: Foundational / RAG & Retrieval / Open-Access (NeurIPS Proceedings / arXiv)
   - **Verified Content Check**: Introduces retrieval-augmented generation (RAG), combining pre-trained parametric memory (a seq2seq generator) with non-parametric memory (a dense vector index of Wikipedia accessed via a pre-trained neural retriever). Compares two formulations—conditioning on the same retrieved passages across the full sequence vs. allowing different passages per token—and evaluates on open-domain QA and knowledge-intensive generation tasks, setting state-of-the-art on three open-domain QA tasks and producing more specific, diverse, and factual generation than parametric-only seq2seq baselines.
   - **Verification Proof**: `arXiv:2005.11401`; `Comments: Accepted at NeurIPS 2020`; verbatim excerpt: `"We explore a general-purpose fine-tuning recipe for retrieval-augmented generation (RAG) -- models which combine pre-trained parametric and non-parametric memory for language generation."`

2. **Title**: Dense Passage Retrieval for Open-Domain Question Answering
   - **Author/Org & Year/Venue**: Vladimir Karpukhin, Barlas Oğuz, Sewon Min, Patrick Lewis, Ledell Wu, Sergey Edunov, Danqi Chen, Wen-tau Yih (Facebook AI, University of Washington, Princeton University) — EMNLP 2020 (pp. 6769–6781)
   - **URL**: `https://aclanthology.org/anthology-files/anthology-files/pdf/emnlp/2020.emnlp-main.550.pdf` (also verified `https://aclanthology.org/2020.emnlp-main.550`)
   - **Level / Category / Cost or License**: Foundational / Dense Retrieval / Open-Access (ACL Anthology, CC-BY-4.0)
   - **Verified Content Check**: Demonstrates that open-domain passage retrieval can be implemented purely with dense representations learned from a small number of questions and passages using a simple dual-encoder framework instead of sparse TF-IDF or BM25. Across multiple open-domain QA datasets, DPR outperforms a strong Lucene-BM25 system by 9%–19% absolute in top-20 passage retrieval accuracy and sets state-of-the-art end-to-end QA results.
   - **Verification Proof**: `Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing, pages 6769–6781, November 16–20, 2020`; verbatim excerpt: `"our dense retriever outperforms a strong Lucene-BM25 system greatly by 9%-19% absolute in terms of top-20 passage retrieval accuracy"`.

3. **Title**: ColBERT: Efficient and Effective Passage Search via Contextualized Late Interaction over BERT
   - **Author/Org & Year/Venue**: Omar Khattab, Matei Zaharia (Stanford University) — ACM SIGIR 2020 (43rd International ACM SIGIR Conference)
   - **URL**: `https://people.eecs.berkeley.edu/~matei/papers/2020/sigir_colbert.pdf` (also verified `https://arxiv.org/html/2004.12832v2`)
   - **Level / Category / Cost or License**: Intermediate-Advanced / Neural Retrieval & Late Interaction / Open-Access (Author PDF / arXiv)
   - **Verified Content Check**: Addresses the high inference cost of cross-encoder BERT rankers by introducing a late interaction architecture (MaxSim over token embeddings) that independently encodes queries and documents with BERT, enabling offline document pre-computation and pruning-friendly vector-similarity indexing for end-to-end retrieval across millions of documents. Achieves effectiveness competitive with existing BERT rankers while running two orders of magnitude faster and using up to four orders of magnitude fewer FLOPs per query.
   - **Verification Proof**: `SIGIR '20, July 25–30, 2020` / `arXiv:2004.12832`; verbatim excerpt: `"while executing two orders-of-magnitude faster and requiring up to four orders-of-magnitude fewer FLOPs per query."`

4. **Title**: Precise Zero-Shot Dense Retrieval without Relevance Labels
   - **Author/Org & Year/Venue**: Luyu Gao, Xueguang Ma, Jimmy Lin, Jamie Callan (Carnegie Mellon University, University of Waterloo) — ACL 2023 (Vol. 1: Long Papers, pp. 1762–1777; arXiv 2022)
   - **URL**: `https://aclanthology.org/2023.acl-long.99` (also verified `https://ar5iv.labs.arxiv.org/html/2212.10496`)
   - **Level / Category / Cost or License**: Intermediate / Zero-Shot Retrieval (HyDE) / Open-Access (ACL Anthology, CC-BY-4.0)
   - **Verified Content Check**: Proposes Hypothetical Document Embeddings (HyDE) for zero-shot dense retrieval with zero relevance labels. Given a query, an instruction-following LLM (e.g., InstructGPT) first generates a hypothetical document capturing relevance patterns (even if factually imperfect), and an unsupervised contrastively learned encoder (e.g., Contriever) encodes it into an embedding vector whose dense bottleneck filters hallucinations and retrieves real corpus neighbors via vector similarity. Outperforms Contriever and rivals fine-tuned retrievers across web search, QA, fact verification, and multilingual tasks (e.g., sw, ko, ja, bn).
   - **Verification Proof**: `Anthology ID: 2023.acl-long.99`; `DOI: 10.18653/v1/2023.acl-long.99`; `arXiv:2212.10496`; verbatim excerpt: `"we propose to pivot through Hypothetical Document Embeddings (HyDE)."`

5. **Title**: Lost in the Middle: How Language Models Use Long Contexts
   - **Author/Org & Year/Venue**: Nelson F. Liu, Kevin Lin, John Hewitt, Ashwin Paranjape, Michele Bevilacqua, Fabio Petroni, Percy Liang — Transactions of the Association for Computational Linguistics (TACL), Vol. 12, pp. 157–173, 2024 (arXiv 2023)
   - **URL**: `https://aclanthology.org/2024.tacl-1.9`
   - **Level / Category / Cost or License**: Intermediate / Long-Context Evaluation / Open-Access Journal (MIT Press / ACL Anthology, CC-BY-4.0)
   - **Verified Content Check**: Evaluates how LLMs utilize long input contexts on multi-document question answering and key-value retrieval by systematically varying the position of relevant information. Discovers a U-shaped performance curve: accuracy is highest when relevant evidence appears at the beginning or end of the context and degrades significantly when models must access evidence in the middle of long contexts, even in explicitly long-context models.
   - **Verification Proof**: `Anthology ID: 2024.tacl-1.9`; `DOI: 10.1162/tacl_a_00638`; `Transactions of the Association for Computational Linguistics, 12:157–173`; verbatim excerpt: `"performance is often highest when relevant information occurs at the beginning or end of the input context, and significantly degrades when models must access relevant information in the middle of long contexts"`.

6. **Title**: Retrieval-Augmented Generation for Large Language Models: A Survey
   - **Author/Org & Year/Venue**: Yunfan Gao, Yun Xiong, Xinyu Gao, Kangxiang Jia, Jinliu Pan, Yuxi Bi, Yi Dai, Jiawei Sun, Meng Wang, Haofen Wang (Tongji University, Fudan University) — arXiv preprint (Dec 2023 / rev. 2024)
   - **URL**: `https://ar5iv.labs.arxiv.org/html/2312.10997` (also verified `https://arxiv.org/html/2312.10997v2`)
   - **Level / Category / Cost or License**: Foundational-Intermediate / RAG Systems Survey / Open-Access (arXiv)
   - **Verified Content Check**: Systematically traces the evolution of RAG into three paradigms—Naive RAG, Advanced RAG, and Modular RAG—and examines the three core components of RAG pipelines: retriever, generator, and augmentation methods. Also catalogs RAG evaluation metrics, evaluation frameworks, modality extensions, and technical stack ecosystem challenges.
   - **Verification Proof**: `arXiv:2312.10997`; Chapters verified: `Introduction, Definition, Framework, Retriever, Generator, Augmentation, Evaluation, Discussion, Prospects`; verbatim excerpt: `"focusing on three key paradigms: Naive RAG, Advanced RAG, and Modular RAG."`

7. **Title**: From Local to Global: A Graph RAG Approach to Query-Focused Summarization
   - **Author/Org & Year/Venue**: Darren Edge, Ha Trinh, Newman Cheng, Joshua Bradley, Alex Chao, Apurva Mody, Steven Truitt, Dasha Metropolitansky, Robert Osazuwa Ness, Jonathan Larson (Microsoft Research / Microsoft) — arXiv preprint (Apr 2024; v2 Feb 2025)
   - **URL**: `http://arxiv.org/pdf/2404.16130.pdf` (also verified `https://arxiv.org/abs/2404.16130`)
   - **Level / Category / Cost or License**: Advanced / GraphRAG & Corpus Sensemaking / Open-Access (arXiv, CC-BY-4.0)
   - **Verified Content Check**: Addresses vector RAG's failure on global corpus-level sensemaking queries (query-focused summarization, e.g., identifying overarching dataset themes). Introduces GraphRAG, which builds a two-stage LLM graph index—first extracting an entity knowledge graph from source documents, then pre-generating community summaries across hierarchically clustered entities—and uses map-reduce summarization over community summaries to produce final answers. Shows substantial gains in comprehensiveness and diversity over conventional RAG on ~1M-token corpora.
   - **Verification Proof**: `arXiv:2404.16130`; verbatim excerpt: `"For a class of global sensemaking questions over datasets in the 1 million token range, we show that GraphRAG leads to substantial improvements over a conventional RAG baseline for both the comprehensiveness and diversity of generated answers."`

8. **Title**: MemGPT: Towards LLMs as Operating Systems
   - **Author/Org & Year/Venue**: Charles Packer, Sarah Wooders, Kevin Lin, Vivian Fang, Shishir G. Patil, Ion Stoica, Joseph E. Gonzalez (UC Berkeley) — arXiv preprint (Oct 2023; v2 Feb 2024)
   - **URL**: `https://arxiv.org/pdf/2310.08560v2` (also verified `https://arxiv.org/abs/2310.08560v2#content`)
   - **Level / Category / Cost or License**: Intermediate-Advanced / Agent Memory & OS-Inspired Context Management / Open-Access (arXiv, CC-BY-4.0)
   - **Verified Content Check**: Proposes virtual context management inspired by hierarchical operating system memory paging between fast and slow memory to overcome fixed LLM context limits. MemGPT manages tiered storage and uses interrupt-driven control flow between the LLM and external memory/user, evaluated on multi-document analysis beyond context limits and long-term multi-session conversational agents.
   - **Verification Proof**: `arXiv:2310.08560v2`; verbatim excerpt: `"we propose virtual context management, a technique drawing inspiration from hierarchical memory systems in traditional operating systems that provide the appearance of large memory resources through data movement between fast and slow memory."`

9. **Title**: Ring Attention with Blockwise Transformers for Near-Infinite Context
   - **Author/Org & Year/Venue**: Hao Liu, Matei Zaharia, Pieter Abbeel — arXiv preprint (Oct 2023; v4 Nov 2023)
   - **URL**: `https://arxiv.org/abs/2310.01889`
   - **Level / Category / Cost or License**: Advanced / Distributed Long-Context Architecture / Open-Access (arXiv)
   - **Verified Content Check**: Eliminates single-device memory bottlenecks for ultra-long sequences by performing blockwise self-attention and feedforward computation distributed across multiple devices in a ring topology, fully overlapping inter-device key-value block communication with blockwise attention compute. Scales maximum context length linearly with device count—enabling millions-of-tokens training and inference without approximations or extra communication overhead.
   - **Verification Proof**: `arXiv:2310.01889`; `DOI: 10.48550/arXiv.2310.01889`; verbatim excerpt: `"enables training and inference of sequences that are up to device count times longer than those achievable by prior memory-efficient Transformers, without resorting to approximations"`.

10. **Title**: Mamba: Linear-Time Sequence Modeling with Selective State Spaces
    - **Author/Org & Year/Venue**: Albert Gu, Tri Dao — arXiv preprint (Dec 2023)
    - **URL**: `https://ar5iv.labs.arxiv.org/html/2312.00752`
    - **Level / Category / Cost or License**: Advanced / Linear-Time Sequence Architectures (SSM) / Open-Access (arXiv)
    - **Verified Content Check**: Identifies why prior subquadratic sequence models (linear attention, gated convolutions, time-invariant SSMs) lag Transformers on discrete modalities like language: inability to perform content-based selection. Parameterizes SSM dynamics as functions of the input so tokens are selectively propagated or forgotten, paired with a hardware-aware parallel scan algorithm in recurrent mode and a simplified attention-free Mamba block. Delivers 5x higher inference throughput than Transformers, linear scaling up to million-length sequences, and Mamba-3B outperforming same-size Transformers while matching Transformers 2x its size.
    - **Verification Proof**: `arXiv:2312.00752`; verbatim excerpt: `"Mamba enjoys fast inference (5 higher throughput than Transformers) and linear scaling in sequence length, and its performance improves on real data up to million-length sequences."`

---

## Section 2: AI Agents, Tool Use & Software Engineering AI (9 Papers)

11. **Title**: ReAct: Synergizing Reasoning and Acting in Language Models
    - **Author/Org & Year/Venue**: Shunyu Yao, Jeffrey Zhao, Dian Yu, Nan Du, Izhak Shafran, Karthik Narasimhan, Yuan Cao (Princeton University, Google Research Brain Team) — arXiv preprint (Oct 2022; v3 Mar 2023)
    - **URL**: `https://ar5iv.labs.arxiv.org/html/2210.03629` (also verified `https://arxiv.org/abs/2210.03629`)
    - **Level / Category / Cost or License**: Foundational / AI Agents & Reasoning-Action Loops / Open-Access (arXiv, CC-BY-4.0)
    - **Verified Content Check**: Interleaves verbal reasoning traces and environment actions in LLMs so reasoning tracks/updates action plans and handles exceptions while actions query external tools/APIs (e.g., Wikipedia API) to ground facts and reduce chain-of-thought hallucination. Achieves strong gains on HotpotQA and FEVER and outperforms imitation and reinforcement learning baselines by 34% absolute success rate on ALFWorld and 10% on WebShop using only 1–2 in-context examples.
    - **Verification Proof**: `arXiv:2210.03629`; verbatim excerpt: `"On two interactive decision making benchmarks (ALFWorld and WebShop), ReAct outperforms imitation and reinforcement learning methods by an absolute success rate of 34% and 10% respectively"`.

12. **Title**: Toolformer: Language Models Can Teach Themselves to Use Tools
    - **Author/Org & Year/Venue**: Timo Schick, Jane Dwivedi-Yu, Roberto Dessi, Roberta Raileanu, Maria Lomeli, Eric Hambro, Luke Zettlemoyer, Nicola Cancedda, Thomas Scialom — NeurIPS 2023 (Advances in Neural Information Processing Systems 36)
    - **URL**: `https://proceedings.neurips.cc/paper_files/paper/2023/hash/d842425e4bf79ba039352da0f658a906-Abstract-Conference.html`
    - **Level / Category / Cost or License**: Foundational / Tool Use & Self-Supervised API Calling / Open-Access (NeurIPS Proceedings)
    - **Verified Content Check**: Shows how LMs can self-supervise tool use via simple APIs using only a handful of demonstrations per API, learning which API to call, when to call it, what arguments to pass, and how to integrate outputs into future token prediction. Evaluates across calculator, Q&A system, search engine, translation, and calendar tools, improving zero-shot downstream performance to compete with much larger models without degrading core language modeling ability.
    - **Verification Proof**: `Advances in Neural Information Processing Systems 36 (NeurIPS 2023)`; `DOI: 10.52202/075280-2997`; verbatim excerpt: `"trained to decide which APIs to call, when to call them, what arguments to pass, and how to best incorporate the results into future token prediction."`

13. **Title**: Reflexion: Language Agents with Verbal Reinforcement Learning
    - **Author/Org & Year/Venue**: Noah Shinn, Federico Cassano, Ashwin Gopinath, Karthik Narasimhan, Shunyu Yao (Northeastern University, MIT, Princeton University) — NeurIPS 2023 (also `arXiv:2303.11366`)
    - **URL**: `https://proceedings.neurips.cc/paper_files/paper/2023/file/1b44b878bb782e6954cd888628510e90-Paper-Conference.pdf` (also verified `https://arxiv.org/abs/2303.11366v3`)
    - **Level / Category / Cost or License**: Intermediate / Self-Reflection & Verbal RL Agents / Open-Access (NeurIPS Proceedings / arXiv, CC-BY-4.0)
    - **Verified Content Check**: Reinforces language agents without weight updates by having agents verbally reflect on scalar or free-form task feedback signals and persist those reflections in an episodic memory buffer to guide subsequent trials. Achieves substantial gains across sequential decision-making, coding, and reasoning, including 91% pass@1 accuracy on HumanEval (surpassing the baseline GPT-4 score of 80%).
    - **Verification Proof**: `NeurIPS 2023` / `arXiv:2303.11366`; verbatim excerpt: `"Reflexion achieves a 91% pass@1 accuracy on the HumanEval coding benchmark, surpassing the previous state-of-the-art GPT-4 that achieves 80%."`

14. **Title**: Generative Agents: Interactive Simulacra of Human Behavior
    - **Author/Org & Year/Venue**: Joon Sung Park, Joseph C. O'Brien, Carrie J. Cai, Meredith Ringel Morris, Percy Liang, Michael S. Bernstein — arXiv preprint (Apr 2023; v2 Aug 2023)
    - **URL**: `https://arxiv.org/abs/2304.03442`
    - **Level / Category / Cost or License**: Intermediate / Agent Architecture (Memory, Reflection, Planning) / Open-Access (arXiv)
    - **Verified Content Check**: Introduces an LLM agent architecture combining a natural-language memory stream, higher-level reflection synthesis, and dynamic retrieval/planning, instantiated as a 25-agent town sandbox inspired by *The Sims*. Demonstrates emergent social coordination (e.g., autonomously spreading party invitations and coordinating attendance from a single seed notion), with ablations confirming observation, planning, and reflection each contribute critically to behavioral believability.
    - **Verification Proof**: `arXiv:2304.03442`; `DOI: 10.48550/arXiv.2304.03442`; verbatim excerpt: `"describe an architecture that extends a large language model to store a complete record of the agent's experiences using natural language, synthesize those memories over time into higher-level reflections, and retrieve them dynamically to plan behavior."`

15. **Title**: Voyager: An Open-Ended Embodied Agent with Large Language Models
    - **Author/Org & Year/Venue**: Guanzhi Wang, Yuqi Xie, Yunfan Jiang, Ajay Mandlekar, Chaowei Xiao, Yuke Zhu, Linxi "Jim" Fan, Anima Anandkumar (NVIDIA, Caltech, UT Austin, Stanford, UW Madison) — arXiv preprint (May 2023)
    - **URL**: `https://ar5iv.labs.arxiv.org/html/2305.16291` (also verified `http://arxiv.org/abs/2305.16291`)
    - **Level / Category / Cost or License**: Intermediate-Advanced / Lifelong Skill-Library Agents / Open-Access (arXiv)
    - **Verified Content Check**: Presents an LLM-powered lifelong learning agent in Minecraft driven via blackbox GPT-4 queries without fine-tuning, built around three mechanisms: (1) an automatic exploration curriculum, (2) a growing skill library of executable, compositional code skills, and (3) iterative prompting with environment feedback, execution errors, and self-verification. Unlocks key tech-tree milestones faster than prior baselines and generalizes learned skills to brand-new worlds from scratch.
    - **Verification Proof**: `arXiv:2305.16291`; `DOI: 10.48550/arXiv.2305.16291`; verbatim excerpt: `"1) an automatic curriculum that maximizes exploration, 2) an ever-growing skill library of executable code for storing and retrieving complex behaviors, and 3) a new iterative prompting mechanism that incorporates environment feedback, execution errors, and self-verification"`.

16. **Title**: SWE-bench: Can Language Models Resolve Real-World GitHub Issues?
    - **Author/Org & Year/Venue**: Carlos E. Jimenez, John Yang, Alexander Wettig, Shunyu Yao, Kexin Pei, Ofir Press, Karthik Narasimhan (Princeton University, Princeton Language and Intelligence, University of Chicago) — ICLR 2024 (also `arXiv:2310.06770`)
    - **URL**: `https://arxiv.org/pdf/2310.06770.pdf` (also verified `https://arxiv.org/abs/2310.06770`)
    - **Level / Category / Cost or License**: Foundational / Software Engineering Benchmark / Open-Access (arXiv, CC-BY-4.0)
    - **Verified Content Check**: Constructs an execution-verified repository-level coding benchmark of 2,294 real GitHub issue-and-PR pairs across 12 popular Python repositories (filtered from 90,000 PRs), requiring fail-to-pass unit test verification and multi-file/long-context coordination. Establishes baseline performance showing Claude 2 resolves only 1.96% of issues, catalyzing modern agentic SWE evaluation.
    - **Verification Proof**: `Published as a conference paper at ICLR 2024` / `arXiv:2310.06770`; verbatim excerpt: `"consisting of 2,294 software engineering problems drawn from real GitHub issues and corresponding pull requests across 12 popular Python repositories... The best-performing model, Claude 2, is able to solve a mere 1.96% of the issues."`

17. **Title**: SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering
    - **Author/Org & Year/Venue**: John Yang, Carlos E. Jimenez, Alexander Wettig, Kilian Lieret, Shunyu Yao, Karthik Narasimhan, Ofir Press (Princeton Language and Intelligence, Princeton University) — NeurIPS 2024 (also `arXiv:2405.15793`)
    - **URL**: `https://proceedings.neurips.cc/paper_files/paper/2024/file/5a7c947568c1b1328ccc5230172e1e7c-Paper-Conference.pdf` (also verified `https://proceedings.neurips.cc/paper_files/paper/2024/hash/5a7c947568c1b1328ccc5230172e1e7c-Abstract-Conference.html`)
    - **Level / Category / Cost or License**: Advanced / Agent-Computer Interface (ACI) & Coding Agents / Open-Access (NeurIPS Proceedings / arXiv, CC-BY-4.0)
    - **Verified Content Check**: Investigates how interface design governs LM agent effectiveness and introduces Agent-Computer Interfaces (ACI) tailored to LM capabilities for creating/editing files, navigating repositories, and running tests. Evaluates SWE-agent on SWE-bench and HumanEvalFix, achieving 12.5% pass@1 on SWE-bench and 87.7% pass@1 on HumanEvalFix, far outperforming non-interactive LM baselines.
    - **Verification Proof**: `NeurIPS 2024` / `arXiv:2405.15793`; verbatim excerpt: `"achieving state-of-the-art performance on both with a pass@1 rate of 12.5% and 87.7%, respectively, far exceeding the previous state-of-the-art achieved with non-interactive language models."`

18. **Title**: AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation
    - **Author/Org & Year/Venue**: Qingyun Wu, Gagan Bansal, Jieyu Zhang, Yiran Wu, Beibin Li, Erkang Zhu, Li Jiang, Xiaoyun Zhang, Shaokun Zhang, Jiale Liu, Ahmed Awadallah, Ryen W. White, Doug Burger, Chi Wang (Microsoft Research, Penn State, UW, Xidian University) — arXiv preprint (Aug 2023; v2 Oct 2023)
    - **URL**: `https://arxiv.org/pdf/2308.08155` (also verified `https://arxiv.org/abs/2308.08155`)
    - **Level / Category / Cost or License**: Intermediate / Multi-Agent Conversation Frameworks / Open-Access (arXiv, CC-BY-4.0)
    - **Verified Content Check**: Introduces the open-source AutoGen framework for building LLM applications with customizable, conversable agents combining LLMs, human inputs, and code/tool execution. Allows developers to program flexible multi-agent conversation topologies via both natural language and code, validated across mathematics, coding, QA, operations research, and online decision-making.
    - **Verification Proof**: `arXiv:2308.08155`; verbatim excerpt: `"AutoGen agents are customizable, conversable, and can operate in various modes that employ combinations of LLMs, human inputs, and tools."`

19. **Title**: The rise and potential of large language model based agents: a survey
    - **Author/Org & Year/Venue**: Zhiheng Xi, Wenxiang Chen, Xin Guo, Wei He, Yiwen Ding, Boyang Hong, Ming Zhang, Junzhe Wang, Senjie Jin, Enyu Zhou, Rui Zheng, Xiaoran Fan, Xiao Wang, Limao Xiong, Yuhao Zhou, Weiran Wang, Changhao Jiang, Yicheng Zou, Xiangyang Liu, Zhangyue Yin, Shihan Dou, Rongxiang Weng, Wenjuan Qin, Yongyan Zheng, Xipeng Qiu, Xuanjing Huang, Qi Zhang, Tao Gui (Fudan University, Meituan) — *Science China Information Sciences*, Vol. 68, Iss. 2, 121101:1–121101:44 (Jan/Feb 2025; originally `arXiv:2309.07864`, Sep 2023)
    - **URL**: `https://scis.scichina.com/en/2025/121101.pdf` (also verified `https://arxiv.org/pdf/2309.07864.pdf`)
    - **Level / Category / Cost or License**: Intermediate / Comprehensive LLM Agents Journal Survey / Open-Access Journal (Science China Press / arXiv)
    - **Verified Content Check**: Traces AI agents from philosophical origins to LLM-driven general agents, introducing a unified three-part conceptual framework—brain, perception, and action—and surveying single-agent, multi-agent, and human-in-the-loop applications alongside emergent behaviors in LLM agent societies and Agent-as-a-Service (AaaS).
    - **Verification Proof**: `Science China Information Sciences February 2025, Vol. 68, Iss. 2, 121101:1–121101:44`; `DOI: 10.1007/s11432-024-4222-0`; `arXiv:2309.07864`.

---

## Section 3: Inference Systems, Compression, Evals, Safety, Interpretability & ML Systems (13 Core + 2 Bonus 2025 Surveys)

20. **Title**: Efficient Memory Management for Large Language Model Serving with PagedAttention
    - **Author/Org & Year/Venue**: Woosuk Kwon, Zhuohan Li, Siyuan Zhuang, Ying Sheng, Lianmin Zheng, Cody Hao Yu, Joseph E. Gonzalez, Hao Zhang, Ion Stoica (UC Berkeley et al.) — SOSP 2023 (also `arXiv:2309.06180`)
    - **URL**: `https://arxiv.org/abs/2309.06180`
    - **Level / Category / Cost or License**: Advanced / LLM Inference & Serving Systems (vLLM) / Open-Access (arXiv, CC-BY-4.0)
    - **Verified Content Check**: Identifies dynamic KV-cache fragmentation and redundant duplication as the primary bottleneck limiting batch sizes in LLM serving. Proposes PagedAttention, inspired by OS virtual memory and paging, and builds vLLM to achieve near-zero KV-cache waste plus flexible intra- and cross-request KV-cache sharing. Improves serving throughput by 2–4x at comparable latency over FasterTransformer and Orca.
    - **Verification Proof**: `arXiv:2309.06180`; `Comments: SOSP 2023`; verbatim excerpt: `"vLLM improves the throughput of popular LLMs by 2-4x with the same level of latency compared to the state-of-the-art systems, such as FasterTransformer and Orca."`

21. **Title**: Fast Inference from Transformers via Speculative Decoding
    - **Author/Org & Year/Venue**: Yaniv Leviathan, Matan Kalman, Yossi Matias (Google Research) — ICML 2023 (Proceedings of the 40th International Conference on Machine Learning, PMLR 202:19274–19286)
    - **URL**: `https://proceedings.mlr.press/v202/leviathan23a/leviathan23a.pdf` (also verified `https://proceedings.mlr.press/v202/leviathan23a.html`)
    - **Level / Category / Cost or License**: Advanced / Lossless Inference Acceleration / Open-Access (PMLR)
    - **Verified Content Check**: Accelerates autoregressive Transformer decoding without retraining, architecture modification, or altering the target output distribution. Uses a faster approximation (draft) model to propose multiple tokens and verifies them in parallel with a single forward pass of the larger target model via a modified rejection-sampling scheme. Demonstrates 2X–3X wall-clock acceleration on T5-XXL compared to standard T5X with mathematically identical outputs.
    - **Verification Proof**: `PMLR 202:19274-19286, 2023`; verbatim excerpt: `"We demonstrate it on T5-XXL and show a 2X-3X acceleration compared to the standard T5X implementation, with identical outputs."`

22. **Title**: AWQ: Activation-aware Weight Quantization for On-Device LLM Compression and Acceleration
    - **Author/Org & Year/Venue**: Ji Lin, Jiaming Tang, Haotian Tang, Shang Yang, Wei-Ming Chen, Wei-Chen Wang, Guangxuan Xiao, Xingyu Dang, Chuang Gan, Song Han — MLSys 2024 (also `arXiv:2306.00978`)
    - **URL**: `https://proceedings.mlsys.org/paper_files/paper/2024/file/42a452cbafa9dd64e9ba4aa95cc1ef21-Paper-Conference.pdf` (also verified `https://arxiv.org/abs/2306.00978v1`)
    - **Level / Category / Cost or License**: Advanced / LLM Quantization & Edge Inference / Open-Access (MLSys Proceedings / arXiv)
    - **Verified Content Check**: Observes that only ~1% of salient LLM weights dominate accuracy and that protecting them via per-channel scaling chosen from activation magnitudes—rather than weights or calibration-set backpropagation—dramatically lowers 3/4-bit weight-only quantization error without overfitting or data-layout reordering. Pairs AWQ with the TinyChat inference engine, achieving >3x speedup over HuggingFace FP16 on desktop and mobile GPUs and enabling 70B Llama-2 deployment on mobile GPUs.
    - **Verification Proof**: `MLSys 2024` / `arXiv:2306.00978`; verbatim excerpt: `"protecting only 1% of salient weights can greatly reduce quantization error... TinyChat, an efficient and flexible inference framework tailored for on-device LLM/VLMs, offering more than 3x speedup over the Huggingface FP16 implementation"`.

23. **Title**: Measuring Massive Multitask Language Understanding
    - **Author/Org & Year/Venue**: Dan Hendrycks, Collin Burns, Steven Basart, Andy Zou, Mantas Mazeika, Dawn Song, Jacob Steinhardt (UC Berkeley, Columbia, UChicago, UIUC) — ICLR 2021 (also `arXiv:2009.03300`)
    - **URL**: `https://arxiv.org/pdf/2009.03300` (also verified `https://arxiv.org/abs/2009.03300`)
    - **Level / Category / Cost or License**: Foundational / Knowledge & Multitask LLM Benchmark (MMLU) / Open-Access (arXiv)
    - **Verified Content Check**: Introduces MMLU, a benchmark of 57 academic and professional tasks spanning STEM, humanities, social sciences, US history, computer science, law, and morality. Shows that while the largest GPT-3 outperformed random guessing by nearly 20 percentage points, models exhibited lopsided accuracy, poor calibration, and near-random performance on socially critical subjects such as law and morality.
    - **Verification Proof**: `Published as a conference paper at ICLR 2021` / `arXiv:2009.03300`; verbatim excerpt: `"The test covers 57 tasks including elementary mathematics, US history, computer science, law, and more."`

24. **Title**: Evaluating Large Language Models Trained on Code
    - **Author/Org & Year/Venue**: Mark Chen, Jerry Tworek, Heewoo Jun, Qiming Yuan, Henrique Ponde de Oliveira Pinto, Jared Kaplan, ..., Wojciech Zaremba (OpenAI) — arXiv preprint (Jul 2021)
    - **URL**: `https://arxiv.org/html/2107.03374v2` (also verified `https://arxiv.org/abs/2107.03374`)
    - **Level / Category / Cost or License**: Foundational / Code Generation & Functional Evaluation (Codex & HumanEval) / Open-Access (arXiv)
    - **Verified Content Check**: Introduces Codex (fine-tuned on public GitHub Python code, a production variant of which powered GitHub Copilot) along with the HumanEval benchmark and execution-based `pass@k` functional correctness evaluation inside a sandbox. Codex solves 28.8% of HumanEval problems at `pass@1` (vs. 0% GPT-3 and 11.4% GPT-J) and 70.2% with 100 samples, while documenting failure modes in variable binding and multi-step docstrings plus security/economic implications.
    - **Verification Proof**: `arXiv:2107.03374`; verbatim excerpt: `"On HumanEval, a new evaluation set we release to measure functional correctness for synthesizing programs from docstrings, our model solves 28.8% of the problems... Using this method, we solve 70.2% of our problems with 100 samples per problem."`

25. **Title**: Holistic Evaluation of Language Models
    - **Author/Org & Year/Venue**: Percy Liang, Rishi Bommasani, Tony Lee, Dimitris Tsipras, Dilara Soylu, Michihiro Yasunaga, ..., Yuta Koreeda (Stanford CRFM / HAI) — *Transactions on Machine Learning Research (TMLR)*, 08/2023 (2024 TMLR Outstanding Certification; `arXiv:2211.09110`)
    - **URL**: `https://arxiv.org/pdf/2211.09110` (also verified `https://arxiv.org/html/2211.09110v2` and `https://blog.tmlr.org/2024/announcing-the-2024-tmlr-outstanding-certification`)
    - **Level / Category / Cost or License**: Intermediate / Multi-Metric LLM Evaluation Journal Paper (HELM) / Open-Access Journal (TMLR / arXiv)
    - **Verified Content Check**: Establishes a standardized scenario-by-metric taxonomy for evaluating LLMs beyond raw accuracy—measuring 7 metrics (accuracy, calibration, robustness, fairness, bias, toxicity, efficiency) across 16 core scenarios plus 7 targeted evaluations (26 scenarios, 42 total scenarios). Evaluates 30 prominent open, limited-access, and closed models, raising evaluation coverage density from an average of 17.9% prior overlap to 96.0% and surfacing 25 top-level findings on capability-risk trade-offs.
    - **Verification Proof**: `Published in Transactions on Machine Learning Research (08/2023)` and `2024 TMLR Outstanding Certification`; `arXiv:2211.09110`; verbatim excerpt: `"We measure 7 metrics (accuracy, calibration, robustness, fairness, bias, toxicity, and efficiency) for each of 16 core scenarios... all 30 models have been densely benchmarked"`.

26. **Title**: TruthfulQA: Measuring How Models Mimic Human Falsehoods
    - **Author/Org & Year/Venue**: Stephanie Lin, Jacob Hilton, Owain Evans (University of Oxford, OpenAI) — ACL 2022 (Vol. 1: Long Papers, pp. 3214–3252; `arXiv:2109.07958`)
    - **URL**: `https://aclanthology.org/2022.acl-long.229.pdf` (also verified `https://arxiv.org/abs/2109.07958v2`)
    - **Level / Category / Cost or License**: Intermediate / Hallucination & Inverse Scaling Evaluation / Open-Access (ACL Anthology, CC-BY-4.0)
    - **Verified Content Check**: Introduces 817 adversarial questions spanning 38 categories (health, law, finance, politics, etc.) designed around common human misconceptions and false beliefs. Evaluates GPT-3, GPT-Neo/J, GPT-2, and T5-based models, finding the best model was truthful on only 58% of questions (vs. 94% human baseline) and revealing an inverse-scaling effect where larger models were generally less truthful because they better imitate web-text falsehoods.
    - **Verification Proof**: `Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics, Volume 1: Long Papers, pages 3214–3252, May 22–27, 2022`; `arXiv:2109.07958`; verbatim excerpt: `"The best model was truthful on 58% of questions, while human performance was 94%... The largest models were generally the least truthful."`

27. **Title**: Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena
    - **Author/Org & Year/Venue**: Lianmin Zheng, Wei-Lin Chiang, Ying Sheng, Siyuan Zhuang, Zhanghao Wu, Yonghao Zhuang, Zi Lin, Zhuohan Li, Dacheng Li, Eric P. Xing, Hao Zhang, Joseph E. Gonzalez, Ion Stoica (UC Berkeley, UCSD, CMU, Stanford) — NeurIPS 2023 (`arXiv:2306.05685`)
    - **URL**: `https://ar5iv.labs.arxiv.org/html/2306.05685` (also verified `https://arxiv.org/abs/2306.05685`)
    - **Level / Category / Cost or License**: Intermediate / Automated Open-Ended Evaluation & Alignment Judging / Open-Access (arXiv)
    - **Verified Content Check**: Analyzes LLM-as-a-judge biases—position, verbosity, self-enhancement bias, and limited reasoning ability—along with mitigation techniques, validating automated judges against MT-Bench (multi-turn benchmark) and Chatbot Arena (30K crowdsourced conversations and 3K expert votes). Demonstrates that strong LLM judges like GPT-4 achieve over 80% agreement with human preferences, matching human-to-human agreement rates.
    - **Verification Proof**: `arXiv:2306.05685`; verbatim excerpt: `"strong LLM judges like GPT-4 can match both controlled and crowdsourced human preferences well, achieving over 80% agreement, the same level of agreement between humans."`

28. **Title**: RAGAS: Automated Evaluation of Retrieval Augmented Generation
    - **Author/Org & Year/Venue**: Shahul Es, Jithin James, Luis Espinosa-Anke, Steven Schockaert (Exploding Gradients, CardiffNLP / Cardiff University, AMPLYFI) — EACL 2024 System Demonstrations (pp. 150–158; `arXiv:2309.15217`)
    - **URL**: `https://aclanthology.org/2024.eacl-demo.16.pdf` (also verified `https://aclanthology.org/2024.eacl-demo.16`)
    - **Level / Category / Cost or License**: Intermediate / Reference-Free RAG Evaluation / Open-Access (ACL Anthology, CC-BY-4.0)
    - **Verified Content Check**: Introduces RAGAS (Retrieval Augmented Generation Assessment), a reference-free evaluation framework that assesses RAG pipelines without ground-truth human annotations across three axes: retrieval context relevance/focus, LLM faithfulness to retrieved context, and overall generation answer quality.
    - **Verification Proof**: `Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics: System Demonstrations, pages 150–158, March 17–22, 2024`; verbatim excerpt: `"a suite of metrics which can be used to evaluate these different dimensions without having to rely on ground truth human annotations."`

29. **Title**: Not What You’ve Signed Up For: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection
    - **Author/Org & Year/Venue**: Kai Greshake, Sahar Abdelnabi, Shailesh Mishra, Christoph Endres, Thorsten Holz, Mario Fritz (Saarland University, CISPA Helmholtz Center, sequire technology GmbH) — ACM Workshop on Artificial Intelligence and Security (AISec '23) (`arXiv:2302.12173`)
    - **URL**: `https://dl.acm.org/doi/pdf/10.1145/3605764.3623985` (also verified `https://arxiv.org/abs/2302.12173`)
    - **Level / Category / Cost or License**: Intermediate-Advanced / LLM Application Security & Threat Modeling / Open-Access (ACM PDF / arXiv)
    - **Verified Content Check**: Identifies Indirect Prompt Injection as a remote threat vector enabled when LLM-integrated applications blur data and instructions: adversaries embed malicious prompts inside external content likely to be retrieved at inference time. Derives a security taxonomy (data theft, worming, ecosystem contamination, unauthorized API invocation) and demonstrates real-world feasibility on Bing Chat, code-completion engines, and GPT-4 synthetic apps.
    - **Verification Proof**: `DOI: 10.1145/3605764.3623985`; `arXiv:2302.12173`; verbatim excerpt: `"reveal several new attack vectors, using Indirect Prompt Injection, that enable adversaries to remotely (i.e., without a direct interface) exploit LLM-integrated applications by strategically injecting prompts into data likely to be retrieved at inference time."`

30. **Title**: Universal and Transferable Adversarial Attacks on Aligned Language Models
    - **Author/Org & Year/Venue**: Andy Zou, Zifan Wang, Nicholas Carlini, Milad Nasr, J. Zico Kolter, Matt Fredrikson (Carnegie Mellon University, Center for AI Safety, Google DeepMind, Bosch Center for AI) — arXiv preprint (Jul 2023)
    - **URL**: `https://arxiv.org/pdf/2307.15043` (also verified `https://ar5iv.labs.arxiv.org/html/2307.15043`)
    - **Level / Category / Cost or License**: Advanced / Adversarial Robustness & Red-Teaming (GCG) / Open-Access (arXiv)
    - **Verified Content Check**: Introduces Greedy Coordinate Gradient (GCG), an automatic greedy-plus-gradient discrete optimization method that constructs adversarial suffixes maximizing an aligned LLM's probability of producing an affirmative response instead of refusing harmful prompts. Demonstrates that suffixes optimized jointly across multiple prompts and open-source models (Vicuna-7B/13B) transfer directly to black-box commercial interfaces (ChatGPT, Bard, Claude) as well as LLaMA-2-Chat, Pythia, and Falcon.
    - **Verification Proof**: `arXiv:2307.15043`; verbatim excerpt: `"our attack (Greedy Coordinate Gradient) finds such universal and transferable prompts by optimizing against multiple smaller open-source LLMs for multiple harmful behaviors... the resulting attack suffix induces objectionable content in the public interfaces to ChatGPT, Bard, and Claude"`.

31. **Title**: Toy Models of Superposition
    - **Author/Org & Year/Venue**: Nelson Elhage, Tristan Hume, Catherine Olsson, Nicholas Schiefer, Tom Henighan, Shauna Kravec, Zac Hatfield-Dodds, Robert Lasenby, Dawn Drain, Carol Chen, Roger Grosse, Sam McCandlish, Jared Kaplan, Dario Amodei, Martin Wattenberg, Christopher Olah (Anthropic) — *Transformer Circuits Thread*, 2022
    - **URL**: `https://transformer-circuits.pub/2022/toy_model/index.html`
    - **Level / Category / Cost or License**: Advanced / Mechanistic Interpretability / Open-Access (Transformer Circuits Thread)
    - **Verified Content Check**: Uses small ReLU toy networks trained on sparse synthetic features to explain why neural network neurons are often polysemantic rather than aligned 1:1 with human-interpretable concepts. Shows that when features are sparse, networks pack more features than hidden dimensions via superposition (tolerating interference filtered by nonlinearities) and can even execute simple computations (such as `abs(x)`) directly while in superposition, linking the theory to compressed sensing bounds.
    - **Verification Proof**: `journal={Transformer Circuits Thread}, year={2022}`; verbatim excerpt: `"When features are sparse, superposition allows compression beyond what a linear model would do, at the cost of 'interference' that requires nonlinear filtering."`

32. **Title**: Hidden Technical Debt in Machine Learning Systems
    - **Author/Org & Year/Venue**: D. Sculley, Gary Holt, Daniel Golovin, Eugene Davydov, Todd Phillips, Dietmar Ebner, Vinay Chaudhary, Michael Young, Jean-François Crespo, Dan Dennison (Google, Inc.) — NIPS 2015 (Advances in Neural Information Processing Systems 28)
    - **URL**: `https://papers.neurips.cc/paper/5656-hidden-technical-debt-in-machine-learning-systems.pdf` (also verified `https://papers.nips.cc/paper/5656-hidden-technical-debt-in-machine-learning-systems`)
    - **Level / Category / Cost or License**: Foundational / Production ML Systems & Architecture / Open-Access (NeurIPS Proceedings)
    - **Verified Content Check**: Establishes the canonical software-architecture taxonomy of ML-specific system maintenance risks beyond pure modeling code: boundary erosion, CACE ("Changing Anything Changes Everything") entanglement, hidden feedback loops, undeclared consumers, unstable/underutilized data dependencies, glue code, pipeline jungles, configuration debt, and external world distribution shifts.
    - **Verification Proof**: `NIPS 2015` (paper `5656`); verbatim excerpt: `"These include boundary erosion, entanglement, hidden feedback loops, undeclared consumers, data dependencies, configuration issues, changes in the external world, and a variety of system-level anti-patterns."`

33. **Title**: Evaluation and Benchmarking of LLM Agents: A Survey *(Bonus 2025 Survey #1 — Agent Evaluation)*
    - **Author/Org & Year/Venue**: Mahmoud Mohammadi, Yipeng Li, Jane Lo, Wendy Yip (SAP Labs) — arXiv preprint (Jul 2025, `arXiv:2507.21504`)
    - **URL**: `https://arxiv.org/pdf/2507.21504.pdf` (also verified `https://arxiv.org/html/2507.21504v1`)
    - **Level / Category / Cost or License**: Intermediate-Advanced / Agent Evaluation & Enterprise Benchmarking / Open-Access (arXiv, CC-BY)
    - **Verified Content Check**: Introduces a two-dimensional taxonomy organizing LLM agent evaluation along (1) Evaluation Objectives (*what* to evaluate: agent behavior, capabilities such as tool use/planning/memory/collaboration, reliability, and safety) and (2) Evaluation Process (*how* to evaluate: interaction modes, datasets/benchmarks, metric computation, tooling, and environments). Highlights overlooked enterprise requirements including role-based access control, reliability guarantees, long-horizon interaction, and audit compliance.
    - **Verification Proof**: `arXiv:2507.21504`; verbatim excerpt: `"introducing a two-dimensional taxonomy that organizes existing work along (1) evaluation objectives—what to evaluate, such as agent behavior, capabilities, reliability, and safety—and (2) evaluation process—how to evaluate, including interaction modes, datasets and benchmarks, metric computation methods, and tooling."`

34. **Title**: A Survey of Context Engineering for Large Language Models *(Bonus 2025 Survey #2 — Context Engineering)*
    - **Author/Org & Year/Venue**: Lingrui Mei, Jiayu Yao, Yuyao Ge, Yiwei Wang, Baolong Bi, Yujun Cai, Jiazhi Liu, Mingyu Li, Zhong-Zhi Li, Duzhen Zhang, Chenlin Zhou, Jiayi Mao, Tianze Xia, Jiafeng Guo, Shenghua Liu (CAS ICT, UC Merced, UQ, PKU, Tsinghua, UCAS) — arXiv preprint (Jul 2025, `arXiv:2507.13334`)
    - **URL**: `https://arxiv.org/pdf/2507.13334`
    - **Level / Category / Cost or License**: Intermediate-Advanced / Context Engineering Systems Survey / Open-Access (arXiv)
    - **Verified Content Check**: Formalizes Context Engineering across over 1,400 research papers by decomposing inference-time payload optimization into foundational Components (Context Retrieval & Generation, Context Processing, Context Management) and architectural System Implementations (modular/agentic/graph RAG, persistent Memory Systems, Tool-Integrated Reasoning, and Multi-Agent Systems). Identifies a critical capability asymmetry: models excel at understanding complex engineered contexts yet struggle to generate equally coherent, sophisticated long-form outputs.
    - **Verification Proof**: `arXiv:2507.13334`; verbatim excerpt: `"Through this systematic analysis of over 1400 research papers, our survey not only establishes a technical roadmap for the field but also reveals a critical research gap: a fundamental asymmetry exists between model capabilities."`
