# Part 2: Verified AI Engineer University Courses, Canonical Textbooks, Math/ML Foundations & Open-Source Repositories

**Verification Summary:**
- **Total Verified Unique Entries:** 47 (exceeding the 34-entry minimum)
  - Category 1 — University & Open AI/ML/LLM Courses: **13** (minimum 9)
  - Category 2 — Canonical Free/Open Textbooks & Math/Stats Foundations: **11** (minimum 8)
  - Category 3 — Open-Source AI Engineer Roadmaps, From-Scratch, RAG, Agents, Evals & Production Repos: **23** (minimum 17)
- **Verification Method:** Every URL below was discovered via `tavily_search` (`search_depth: "advanced"`) and individually verified via `tavily_extract` (`basic` / `advanced` extraction). Zero failed, 404, or empty URLs are included.
- **Excluded Scope (Zero Overlap):** Microsoft, Hugging Face, Google, Anthropic, OpenAI, DeepLearning.AI, NVIDIA, AWS, and Meta official brand courses/repositories were intentionally excluded.
- **Important Live Verification Notes:**
  1. `https://www.phontron.com/class/anlp-fall2024/` timed out under `basic` extraction and succeeded cleanly when retried with `extract_depth: "advanced"`.
  2. `https://bbycroft.net/llm` returned only a 22-character client-side shell (`LLM Visualization Home`), so it was replaced by the verified source repository `https://github.com/bbycroft/llm-viz`.
  3. `https://github.com/OWASP/www-project-top-10-for-large-language-model-applications` is marked as a legacy historical archive; its README points to the active 2026 repository `https://github.com/GenAI-Security-Project/GenAI-LLM-Top10` and `https://genai.owasp.org/initiatives/top-10-for-llm-and-genai/`, both verified.
  4. `https://neuralnetworksanddeeplearning.com` (Michael Nielsen) was verified as intentionally taken offline by the author in November 2026 and was replaced by Simon J.D. Prince's live MIT Press textbook `https://udlbook.github.io/udlbook/` (*Understanding Deep Learning*).

---

## Category 1: Top University & Open AI/ML/LLM Courses (13 Verified Entries)

### 1. CS229: Machine Learning
- **Title:** CS229: Machine Learning
- **Author/Org & Year/Venue:** Stanford University (Summer 2026 instructors: Jehangir Amjad, Anand Avati; historical offerings Fall 2020–Spring 2026 linked)
- **URL:** https://cs229.stanford.edu/
- **Level / Category / Cost or License:** University Course (Undergraduate/Graduate) | Machine Learning Foundations | Public course portal (note: current Summer 2026 Canvas/syllabus document links note Stanford login is required for affiliates)
- **Verified Content Check:** Broad introduction to machine learning and statistical pattern recognition covering supervised learning (generative learning, parametric/non-parametric learning, neural networks), unsupervised learning (clustering, dimensionality reduction), learning theory (bias/variance tradeoffs, practical advice), reinforcement learning and adaptive control, plus applications in robotic control, data mining, autonomous navigation, bioinformatics, speech recognition, and text/web processing. Prerequisites: Python/NumPy (`CS106A`/`CS106B`), probability (`CS 109`/`MATH151`), multivariable calculus & linear algebra (`MATH51`/`CS205L`).
- **Verification Proof:** Extracted `TITLE: CS229: Machine Learning`; verbatim snippet: `"This course provides a broad introduction to machine learning and statistical pattern recognition. Topics include: supervised learning (generative learning, parametric/non-parametric learning, neural networks); unsupervised learning (clustering, dimensionality reduction); learning theory (bias/variance tradeoffs, practical advice); reinforcement learning and adaptive control."`

### 2. Stanford CS 224N: Natural Language Processing with Deep Learning
- **Title:** Stanford CS 224N | Natural Language Processing with Deep Learning
- **Author/Org & Year/Venue:** Stanford University (archived offerings including Winter 2025, Spring 2024, Winter 2023)
- **URL:** https://web.stanford.edu/class/cs224n/
- **Level / Category / Cost or License:** University Course (Graduate/Advanced Undergraduate) | Deep Learning for NLP & LLMs | Free public lecture playlists, archived websites, student reports, and reference texts
- **Verified Content Check:** Covers deep learning fundamentals for NLP and Large Language Models using Python, NumPy, and PyTorch through lectures, programming assignments, and a final project. Includes direct links to Winter 2025 / Spring 2024 archived sites, full YouTube lecture video playlists (Spring 2024, Winter 2023), student project reports, and free online reference texts (Jurafsky & Martin SLP3; Hal Daumé's *A Course in Machine Learning*).
- **Verification Proof:** Extracted `TITLE: Stanford CS 224N | Natural Language Processing with Deep Learning`; verbatim snippet: `"In this course, students will gain a thorough introduction to both the basics of Deep Learning for NLP and the latest cutting-edge research on Large Language Models (LLMs). Through lectures, assignments and a final project, students will learn the necessary skills to design, implement, and understand their own neural network models, using the Pytorch framework."`

### 3. Stanford CS324: Large Language Models
- **Title:** CS324 - Large Language Models
- **Author/Org & Year/Venue:** Stanford University (Winter 2022)
- **URL:** https://stanford-cs324.github.io/winter2022/
- **Level / Category / Cost or License:** University Course (Graduate Seminar/Course) | Large Language Models | Free public course site & lecture notes (Canvas recordings restricted to enrolled students)
- **Verified Content Check:** Covers the modeling, theory, ethics, and systems aspects of pre-trained Large Language Models, with 45-minute lecture notes, panel-based paper reviews/discussions (20% of grade), and two major projects (80% of grade), including Project 1 on evaluating language models such as GPT-3.
- **Verification Proof:** Extracted `TITLE: Home | CS324`; verbatim snippet: `"In this course, students will learn the fundamentals about the modeling, theory, ethics, and systems aspects of large language models, as well as gain hands-on experience working with them."` and `"Project 1 is on evaluating language models."`

### 4. Stanford CS336: Language Modeling from Scratch
- **Title:** Stanford CS336 | Language Modeling from Scratch
- **Author/Org & Year/Venue:** Stanford University (Instructors: Tatsunori Hashimoto, Percy Liang; Spring 2026, Spring 2025, Spring 2024)
- **URL:** https://cs336.stanford.edu/
- **Level / Category / Cost or License:** University Course (Graduate, 5-unit) | End-to-End LLM Engineering & Systems | Free public lectures, YouTube playlist, and 5 open-source GitHub assignment repositories
- **Verified Content Check:** Implementation-heavy from-scratch LLM engineering course with 17+ lecture modules (tokenization, PyTorch/einops, FLOPs/memory/arithmetic intensity, architectures/hyperparameters, MoE, GPUs/TPUs, Triton kernels, parallelism, scaling laws, inference, evaluation, Common Crawl data curation/filtering/deduplication, SFT/RLHF/RLVR/multimodal alignment) and 5 GitHub assignments: Assignment 1 (`Basics`), Assignment 2 (`Systems` — FlashAttention2 in Triton + distributed training), Assignment 3 (`Scaling`), Assignment 4 (`Data`), and Assignment 5 (`Alignment and Reasoning RL` + optional DPO safety alignment).
- **Verification Proof:** Extracted `TITLE: Stanford CS336 | Language Modeling from Scratch`; verbatim snippet: `"Assignment 2: Systems + Profile and benchmark the model and layers from Assignment 1 using advanced tools, optimize Attention with your own Triton implementation of FlashAttention2. + Build a memory-efficient, distributed version of the Assignment 1 model training code."`

### 5. Stanford CS231n: Deep Learning for Computer Vision
- **Title:** Stanford University CS231n: Deep Learning for Computer Vision
- **Author/Org & Year/Venue:** Stanford University (Spring 2026 instructors: Fei-Fei Li, Ehsan Adeli, Justin Johnson)
- **URL:** https://cs231n.stanford.edu/
- **Level / Category / Cost or License:** University Course (10-week) | Computer Vision & Deep Learning | Free public website, notes, Python/NumPy tutorials, and historical archives (Spring 2026 Canvas videos restricted to enrolled students)
- **Verified Content Check:** Covers image classification, backpropagation, CNN architectures, visual recognition, localization, detection, and training/fine-tuning multi-million parameter neural networks in Python/NumPy/PyTorch, graded via 3 programming/written assignments (45%), midterm (20%), and final project (35%). Includes an interactive ConvNetJS CIFAR-10 live demo on the landing page.
- **Verification Proof:** Extracted `TITLE: Stanford University CS231n: Deep Learning for Computer Vision`; verbatim snippet: `"During the 10-week course, students will learn to implement and train their own neural networks and gain a detailed understanding of cutting-edge research in computer vision."`

### 6. MIT 6.S191: Introduction to Deep Learning
- **Title:** MIT Deep Learning 6.S191 — Introduction to Deep Learning
- **Author/Org & Year/Venue:** Massachusetts Institute of Technology (Alexander Amini, Ava Amini; 2026 edition, Mar 30 – May 25, 2026)
- **URL:** https://introtodeeplearning.com/
- **Level / Category / Cost or License:** University Course (MIT 3-unit) | Deep Learning Foundations & Generative AI | Free & Open-Source under **MIT License**
- **Verified Content Check:** High-intensity bootcamp featuring 9 lectures (`Lecture 1` through `Lecture 9`) with downloadable PDF slides, YouTube videos, and GitHub software labs (`MITDeepLearning/introtodeeplearning`), covering deep learning foundations, sequence modeling, computer vision, generative modeling, LLMs, and safety/AI for science. Prerequisites assume basic derivatives and matrix multiplication.
- **Verification Proof:** Extracted `TITLE: MIT Deep Learning 6.S191`; verbatim snippet: `"All materials are open-sourced to the world for free and are copyrighted under the MIT license."` and `"In 2026, 6.S191 will be offered as a for-credit 3-unit MIT course and graded P/D/F based on completion of project proposal assignment."`

### 7. Full Stack Deep Learning: Full Stack LLM Bootcamp
- **Title:** Full Stack LLM Bootcamp
- **Author/Org & Year/Venue:** Full Stack Deep Learning (UC Berkeley PhD alumni team; April 2023 San Francisco / Spring 2023 edition)
- **URL:** https://fullstackdeeplearning.com/llm-bootcamp/
- **Level / Category / Cost or License:** Independent / University-Affiliated Bootcamp | Production LLM Engineering & LLMOps | Free online recordings and materials
- **Verified Content Check:** Eight core recorded lectures focused on building and shipping LLM-powered applications: *Learn to Spell: Prompt Engineering and Other Magic*, *LLMOps: Deployment and Learning in Production*, *UX for Language User Interfaces*, *Augmented Language Models*, *Launch an LLM App in One Hour*, *What's Next?*, *LLM Foundations*, and *askFSDL Walkthrough*.
- **Verification Proof:** Extracted `TITLE: LLM Bootcamp - The Full Stack`; verbatim snippet: `"We ran that program as an in-person bootcamp in San Francisco in April 2023. The recorded lectures are available for free."` and `"We are excited to share this course with you for free."`

### 8. UC Berkeley RDI: Large Language Model Agents MOOC
- **Title:** Large Language Model Agents (Fall 2024 MOOC)
- **Author/Org & Year/Venue:** UC Berkeley Center for Responsible, Decentralized Intelligence (RDI) — Dawn Song (UC Berkeley) & Xinyun Chen (Fall 2024)
- **URL:** https://llmagents-learning.org/f24
- **Level / Category / Cost or License:** University MOOC | LLM Agents, Reasoning, Infrastructure & Safety | Free public video lectures, syllabus, quizzes, and labs (companion source repo: `https://github.com/rdi-berkeley/llm-agents-mooc`, 11 stars)
- **Verified Content Check:** 12-lecture MOOC featuring guest speakers including Denny Zhou, Shunyu Yao, Chi Wang, Jerry Liu, Omar Khattab, Graham Neubig, Yuandong Tian, Jim Fan, Percy Liang, and Ben Mann. Covers LLM foundations, agent task automation, agent infrastructures, evaluation/benchmarking, code generation, robotics, web automation, medical, and scientific agents, plus 12 weekly quizzes, a written article, 3 labs, and a hackathon.
- **Verification Proof:** Extracted `TITLE: Large Language Model Agents`; verbatim snippet: `"Large language models (LLMs) have revolutionized a wide range of domains. In particular, LLMs have been developed as agents to interact with the world and handle various tasks... Complete all 12 quizzes associated with each lecture... Pass all 3 lab assignments."`

### 9. CMU 11-711: Advanced Natural Language Processing
- **Title:** CMU Advanced NLP Fall 2024 (CS11-711)
- **Author/Org & Year/Venue:** Carnegie Mellon University, Language Technologies Institute (Instructor: Graham Neubig; Fall 2024)
- **URL:** https://www.phontron.com/class/anlp-fall2024/
- **Level / Category / Cost or License:** University Course (Graduate) | Advanced NLP & Neural Language Models | Free public course website, assignments, schedule, and poster archive
- **Verified Content Check:** Graduate-level NLP course covering syntactic, semantic, and discourse analysis alongside modern neural network modeling and learning algorithms for translation, question answering, and language modeling, culminating in an open-ended project reimplementing and improving research methods. Navigation includes Home, Assignments, Course Details, Poster Presentation, Schedule, and Staff.
- **Verification Proof:** Extracted `TITLE: CMU Advanced NLP Fall 2024`; verbatim snippet: `"CS11-711 Advanced Natural Language Processing (at Carnegie Mellon University's Language Technology Institute) is an introductory graduate-level course on natural language processing aimed at students who are interested in doing cutting-edge research in the field."`

### 10. CMU 11-667: Large Language Models Methods and Applications
- **Title:** Large Language Models Methods and Applications (11-667)
- **Author/Org & Year/Venue:** Carnegie Mellon University (Fall 2023)
- **URL:** https://2023.cmu-llms.org/
- **Level / Category / Cost or License:** University Course (Graduate) | LLM Architectures, Scaling & Deployment | Free public syllabus and readings
- **Verified Content Check:** Covers network architectures, training, inference, evaluation, interpretability, alignment, emergent capabilities, downstream applications, large-scale pretraining efficiency, deployment challenges, and frontiers. Assessment structure: 3 individual homeworks, in-class reading quizzes, midterm exam (20%), and group course project (45%). Prerequisites: ML equivalent to CMU `10-301`/`10-601`.
- **Verification Proof:** Extracted `TITLE: Syllabus | 11-667`; verbatim snippet: `"Large Language Models Methods and Applications (11-667) is a graduate-level course that aims to provide a holistic view of the current state of large language models."`

### 11. CMU 10-414/714: Deep Learning Systems — Algorithms and Implementation
- **Title:** Deep Learning Systems — Algorithms and Implementation (CMU 10-414/714)
- **Author/Org & Year/Venue:** Carnegie Mellon University (Fall 2026)
- **URL:** https://dlsyscourse.org/
- **Level / Category / Cost or License:** University Course (Undergraduate/Graduate) | Deep Learning Systems & CUDA/C++ Kernels | Free public lectures, recordings, slides, and programming assignments
- **Verified Content Check:** Students build the complete `Needle` ("Necessary Elements of Deep Learning") framework from scratch across 5 programming assignments (`HW0`: softmax regression, `HW1`: automatic differentiation, `HW2`: NN modules & optimizers, `HW3`: NDArray with CPU/CUDA backends, `HW4`: convolutions, RNNs, and advanced architectures) using the `mugrade` autograder, plus a group project implementing a major feature and model in `Needle`.
- **Verification Proof:** Extracted `TITLE: Deep Learning Systems`; verbatim snippet: `"Five programming assignments (HW0-HW4) where students incrementally build the Needle deep learning library: HW0: Background review and softmax regression... HW1: Automatic differentiation framework... HW3: NDArray library with CPU/CUDA backends."`

### 12. fast.ai: Practical Deep Learning for Coders (Part 1)
- **Title:** Practical Deep Learning for Coders — Part 1
- **Author/Org & Year/Venue:** fast.ai (recorded at the University of Queensland; 2022 edition)
- **URL:** https://course.fast.ai/
- **Level / Category / Cost or License:** Open Course (Beginner/Practitioner with coding experience) | Applied Deep Learning | Free course, videos, and Jupyter notebooks
- **Verified Content Check:** Top-down 9-lesson curriculum (~90 minutes per lesson) covering Lesson 1 (`Getting started`), Lesson 2 (`Deployment`), Lesson 3 (`Neural net foundations`), Lesson 4 (`Natural Language (NLP)`), Lesson 5 (`From-scratch model`), Lesson 6 (`Random forests`), Lesson 7 (`Collaborative filtering`), Lesson 8 (`Convolutions (CNNs)`), and Bonus (`Data ethics`), paired with lesson summaries and interactive Jupyter notebooks runnable on free cloud resources.
- **Verification Proof:** Extracted `TITLE: Practical Deep Learning for Coders - Practical Deep Learning`; verbatim snippet: `"Practical Deep Learning for Coders 2022 part 1, recorded at the University of Queensland... There are 9 lessons, and each lesson is around 90 minutes long."`

### 13. fast.ai Part 2: From Deep Learning Foundations to Stable Diffusion
- **Title:** Practical Deep Learning for Coders — Part 2 overview (*Deep Learning Foundations to Stable Diffusion*)
- **Author/Org & Year/Venue:** fast.ai (2023)
- **URL:** https://course.fast.ai/Lessons/part2.html
- **Level / Category / Cost or License:** Open Course (Intermediate/Advanced) | Diffusion Models & PyTorch Internals | Free course (>30 hours of video)
- **Verified Content Check:** Over 30 hours of video (Lessons 9–25 plus bonus lessons 9a–9b) building Stable Diffusion and a custom deep learning framework (`miniai`) from scratch in PyTorch. Covers matrix multiplication, mean shift clustering, backpropagation, autoencoders, initialization/normalization, accelerated SGD & ResNets, DDPM/DDIM, mixed precision, Karras et al. (2022), super-resolution, attention & transformers, latent diffusion, and Python/nbdev engineering.
- **Verification Proof:** Extracted `TITLE: Practical Deep Learning for Coders - Part 2 overview`; verbatim snippet: `"In this course, containing over 30 hours of video content, we implement the astounding Stable Diffusion algorithm from scratch!... Throughout the course, we'll use PyTorch to implement our models, and will create our own deep learning framework called miniai."`

---

## Category 2: Canonical Free/Open Textbooks & Math/Stats Foundations (11 Verified Entries)

### 14. Dive into Deep Learning (D2L)
- **Title:** Dive into Deep Learning (1.0.3 documentation)
- **Author/Org & Year/Venue:** Aston Zhang, Zachary C. Lipton, Mu Li, Alexander J. Smola (Cambridge University Press, 2023)
- **URL:** https://d2l.ai/
- **Level / Category / Cost or License:** Textbook (Undergraduate/Graduate) | Interactive Deep Learning | Free open-source web book & executable Jupyter notebooks (PyTorch, NumPy/MXNet, JAX, TensorFlow)
- **Verified Content Check:** Adopted at 500 universities across 70 countries. Covers 20 core chapters plus appendices: 1. Introduction, 2. Preliminaries, 3. Linear Neural Networks for Regression, 4. Linear Neural Networks for Classification, 5. Multilayer Perceptrons, 6. Builders' Guide, 7–8. CNNs & Modern CNNs, 9–10. RNNs & Modern RNNs, 11. Attention Mechanisms and Transformers, 12. Optimization Algorithms, 13. Computational Performance, 14. Computer Vision, 15–16. NLP Pretraining & Applications, 17. Reinforcement Learning, 18. Gaussian Processes, 19. Hyperparameter Optimization, 20. GANs, plus Mathematics for Deep Learning appendix.
- **Verification Proof:** Extracted `TITLE: Dive into Deep Learning — Dive into Deep Learning 1.0.3 documentation`; verbatim snippet: `"Interactive deep learning book with code, math, and discussions / Implemented with PyTorch, NumPy/MXNet, JAX, and TensorFlow / Adopted at 500 universities from 70 countries."`

### 15. Deep Learning (MIT Press)
- **Title:** Deep Learning
- **Author/Org & Year/Venue:** Ian Goodfellow, Yoshua Bengio, Aaron Courville (MIT Press, 2016)
- **URL:** https://www.deeplearningbook.org/
- **Level / Category / Cost or License:** Textbook (Graduate/Theoretical Foundation) | Deep Learning Theory & Math | Free complete HTML online edition (MIT Press contract limits downloadable copies)
- **Verified Content Check:** Organized into three major parts with accompanying exercises, lecture slides, and LaTeX notation templates: Part I (`Applied Math and Machine Learning Basics` — linear algebra, probability, numerical computation, ML basics), Part II (`Modern Practical Deep Networks` — deep feedforward nets, regularization, optimization, CNNs, sequence modeling, methodology), and Part III (`Deep Learning Research` — linear factor models, autoencoders, representation learning, Monte Carlo, deep generative models).
- **Verification Proof:** Extracted `TITLE: Deep Learning`; verbatim snippet: `"The Deep Learning textbook is a resource intended to help students and practitioners enter the field of machine learning in general and deep learning in particular. The online version of the book is now complete and will remain available online for free."`

### 16. Probabilistic Machine Learning: An Introduction (Book 1)
- **Title:** Probabilistic Machine Learning: An Introduction
- **Author/Org & Year/Venue:** Kevin Patrick Murphy (MIT Press, March 2022; draft PDF updated April 18, 2025)
- **URL:** https://probml.github.io/pml-book/book1.html
- **Level / Category / Cost or License:** Textbook (Undergraduate/Graduate) | Probabilistic ML & Bayesian Foundations | Free draft PDF under **CC-BY-NC-ND** license + open Colab notebooks (`pyprobml`) & non-starred exercise solutions
- **Verified Content Check:** Unifies classical and modern machine learning through probabilistic modeling and Bayesian decision theory, bridging statistics, information theory, optimization, supervised/unsupervised learning, and deep neural networks, paired with chapter-by-chapter Colab notebooks to reproduce book figures (`probml/pyprobml`).
- **Verification Proof:** Extracted page `# Probabilistic Machine Learning: An Introduction`; verbatim snippet: `"Draft pdf file, 2025-04-18. CC-BY-NC-ND license... Code to reproduce most of the figures (github.com/probml/pyprobml/tree/master/notebooks/book1)."`

### 17. Probabilistic Machine Learning: Advanced Topics (Book 2)
- **Title:** Probabilistic Machine Learning: Advanced Topics
- **Author/Org & Year/Venue:** Kevin Patrick Murphy (MIT Press, 2023; draft PDF updated December 10, 2025)
- **URL:** https://probml.github.io/pml-book/book2.html
- **Level / Category / Cost or License:** Textbook (Graduate/Research) | Advanced Inference, Generative Models & Graphical Models | Free draft PDF under **CC-BY-NC-ND** license + figure generation code
- **Verified Content Check:** Sequel to *An Introduction*, systematizing advanced probabilistic ML topics including approximate inference, variational inference, MCMC, deep generative models, causal/decision-theoretic methods, and structured modeling with supplementary materials and reproducible code.
- **Verification Proof:** Extracted page `book2.html`; verbatim snippet: `"MIT Press, 2023. - Draft pdf of the main book, 2025-Dec-10. CC-BY-NC-ND license."` and BibTeX `title = "Probabilistic Machine Learning: Advanced Topics"`.

### 18. Mathematics for Machine Learning
- **Title:** Mathematics for Machine Learning
- **Author/Org & Year/Venue:** Marc Peter Deisenroth, A. Aldo Faisal, Cheng Soon Ong (Cambridge University Press, April 2020)
- **URL:** https://mml-book.github.io/
- **Level / Category / Cost or License:** Textbook (Foundational Math) | Linear Algebra, Vector Calculus, Probability & Optimization | Free official PDFs kept permanently available on companion webpage + Jupyter notebook tutorials
- **Verified Content Check:** Divided into two parts bridging high-school/early undergrad math to ML algorithms: Part I (`Mathematical Foundations`: Introduction & Motivation, Linear Algebra, Analytic Geometry, Matrix Decompositions, Vector Calculus, Probability & Distributions, Continuous Optimization) and Part II (`Central Machine Learning Problems`: When Models Meet Data, Linear Regression, Dimensionality Reduction with PCA, Density Estimation with Gaussian Mixture Models, Classification with SVMs) plus Jupyter notebooks and exercises.
- **Verification Proof:** Extracted `TITLE: Mathematics for Machine Learning`; verbatim snippet: `"We will keep PDFs of this book freely available. Part I: Mathematical Foundations / Part II: Central Machine Learning Problems."`

### 19. An Introduction to Statistical Learning (ISLP & ISLR)
- **Title:** An Introduction to Statistical Learning
- **Author/Org & Year/Venue:** Gareth James, Daniela Witten, Trevor Hastie, Rob Tibshirani, Jonathan Taylor (ISLR 1st ed. 2013; ISLR 2nd ed. 2021; ISLP Python ed. 2023)
- **URL:** https://www.statlearning.com/
- **Level / Category / Cost or License:** Textbook (Introductory/Applied Stats & ML) | Statistical Learning (Python & R) | Free official PDF downloads for both Python (`ISLP`) and R (`ISLR2`) editions
- **Verified Content Check:** Accessible, application-oriented statistical learning textbook with end-of-chapter hands-on labs in Python (`ISLP`) and R (`ISLR`), covering statistical learning overview, regression, classification, resampling methods, linear model selection & regularization, moving beyond linearity, tree-based methods, support vector machines, deep learning, survival analysis, unsupervised learning, and multiple testing.
- **Verification Proof:** Extracted `TITLE: An Introduction to Statistical Learning`; verbatim snippet: `"Download ISL with R / Download ISL with Python... Each edition contains a lab at the end of each chapter, which demonstrates the chapter's concepts in either R or Python."`

### 20. Understanding Deep Learning
- **Title:** Understanding Deep Learning
- **Author/Org & Year/Venue:** Simon J.D. Prince (MIT Press, 2023; companion site actively updated through 2026)
- **URL:** https://udlbook.github.io/udlbook/
- **Level / Category / Cost or License:** Textbook (Undergraduate/Graduate) | Modern Deep Learning & Generative Architectures | Free PDF chapters, figures, slides, and 68 Python/Colab notebook exercises
- **Verified Content Check:** 20 comprehensive chapters with 68 missing-code Python/Colab exercises: 01. Introduction, 02. Supervised learning, 03. Shallow neural networks, 04. Deep neural networks, 05. Loss functions, 06. Training models, 07. Gradients & initialization, 08. Measuring performance, 09. Regularization, 10. Convolutional networks, 11. Residual networks, 12. Transformers, 13. Graph neural networks, 14. Unsupervised learning, 15. GANs, 16. Normalizing flows, 17. Variational autoencoders, 18. Diffusion models, 19. Deep reinforcement learning, and 20. Why does deep learning work?
- **Verification Proof:** Extracted `TITLE: Understanding Deep Learning`; verbatim snippet: `"Sixty eight python notebook exercises with missing code to fill in based on the text"` and BibTeX `author = "Simon J.D. Prince", title = "Understanding Deep Learning", publisher = "The MIT Press", year = 2023`.

### 21. Speech and Language Processing (3rd Edition Draft)
- **Title:** Speech and Language Processing (3rd ed. draft)
- **Author/Org & Year/Venue:** Daniel Jurafsky and James H. Martin (Stanford University / University of Colorado; August 19, 2026 online manuscript release)
- **URL:** https://web.stanford.edu/~jurafsky/slp3/
- **Level / Category / Cost or License:** Textbook (Undergraduate/Graduate) | NLP, Computational Linguistics, Speech & Language Models | Free online manuscript PDF (`ed3book_aug26.pdf`), individual chapters, and instructor slides
- **Verified Content Check:** Canonical NLP textbook updated for the LLM era: features a redesigned Chapter 1 introducing LLMs, a unified chapter merging Transformers, pretraining, and decoding/sampling, and an in-progress Chapter 10 on interpretability, plus expanded exercises and archived Jan 2026 / Aug 2025 drafts.
- **Verification Proof:** Extracted `TITLE: Speech and Language Processing`; verbatim snippet: `"Here is a single pdf of Aug 19, 2026 book! ... Feel free to use the draft chapters and slides in your classes... Daniel Jurafsky and James H. Martin. 2026."`

### 22. 3Blue1Brown: Neural Networks Series
- **Title:** But what is a Neural Network? (3Blue1Brown Neural Networks Chapter 1 & Series)
- **Author/Org & Year/Venue:** Grant Sanderson / 3Blue1Brown (text adaptation by Josh Pullen; launched Oct 5, 2017, expanded through Transformer chapters)
- **URL:** https://www.3blue1brown.com/lessons/neural-networks
- **Level / Category / Cost or License:** Visual Math/CS Explainer | Neural Networks & Backpropagation Intuition | Free videos, interactive web figures, and written text adaptations
- **Verified Content Check:** Builds geometric and intuitive mental models of neural networks using handwritten-digit recognition: neurons as numbers, hidden layers breaking problems into subcomponents, weighted sums + biases, sigmoid/activation functions, compact matrix notation, gradient descent, and backpropagation.
- **Verification Proof:** Extracted `TITLE: But what is a Neural Network? | 3Blue1Brown`; verbatim snippet: `"Neural Networks / Chapter 1 / An overview of what a neural network is, introduced in the context of recognizing hand-written digits. Oct 5, 2017 / Lesson by Grant Sanderson / Text adaptation by Josh Pullen."`

### 23. StatQuest with Josh Starmer
- **Title:** StatQuest (Free Live Training & Visual Statistics/ML Foundations)
- **Author/Org & Year/Venue:** Josh Starmer (former genetics researcher at UNC-Chapel Hill)
- **URL:** https://live.statquest.org/
- **Level / Category / Cost or License:** Educational Platform / Video & Live Masterclasses | Statistics, Classical ML & AI Intuition | Free masterclasses & video library (also verified `https://statquest.org/about.html`)
- **Verified Content Check:** Breaks complex statistics and ML methods into visual, jargon-free step-by-step explanations and code walkthroughs ("Understand the concept, see it applied in code, know what the results mean"), with free live masterclasses covering Support Vector Machines, Principal Component Analysis, Linear Discriminant Analysis, Naive Bayes, and Decision Trees.
- **Verification Proof:** Extracted `TITLE: Free Live Training from StatQuest`; verbatim snippet: `"Join Josh Starmer (and 'Squatch and Norm) for free, live masterclasses on statistics, machine learning, and AI... Live with Josh Starmer 100% free No ML expertise required."`

### 24. Machine Learning Foundations (`jonkrohn/ML-foundations`)
- **Title:** Machine Learning Foundations: Linear Algebra, Calculus, Statistics & Computer Science
- **Author/Org & Year/Venue:** Jon Krohn (GitHub)
- **URL:** https://github.com/jonkrohn/ML-foundations
- **Level / Category / Cost or License:** Open Curriculum & Code Repo (Beginner-Intermediate) | ML Math & CS Foundations | Free & Open-Source under **MIT License** (`4.9k` stars, `2.3k` forks, 496 commits)
- **Verified Content Check:** Eight structured subjects organized into 4 foundational areas with hands-on PyTorch/TensorFlow Jupyter notebooks: Linear Algebra (`1-intro-to-linear-algebra.ipynb`, `2-linear-algebra-ii.ipynb`), Calculus (`3-calculus-i.ipynb` Limits & Derivatives, `4-calculus-ii.ipynb` Partial Derivatives & Integrals), Probability & Statistics (`5-probability.ipynb`, `6-statistics.ipynb`), and Computer Science (`7-algos-and-data-structures.ipynb`, `8-optimization.ipynb`), plus SGD/gradient descent from-scratch notebooks.
- **Verification Proof:** Extracted `TITLE: GitHub - jonkrohn/ML-foundations`; verbatim snippet: `"4.9k stars / 2.3k forks / MIT license... There are eight subjects in the curriculum, organized into four subject areas."`

---

## Category 3: Open-Source AI Engineer Roadmaps, From-Scratch, RAG, Agents, Evals & Production Repos (23 Verified Entries)

### 25. Neural Networks: Zero to Hero (`karpathy/nn-zero-to-hero`)
- **Title:** Neural Networks: Zero to Hero
- **Author/Org & Year/Venue:** Andrej Karpathy (GitHub / YouTube)
- **URL:** https://github.com/karpathy/nn-zero-to-hero
- **Level / Category / Cost or License:** Open Course & Code Repo (Beginner to Intermediate) | Neural Networks & GPT from Scratch | Free & Open-Source (MIT `LICENSE` file in repo)
- **Verified Content Check:** Eight spelled-out coding lectures with `lectures/` Jupyter notebooks and exercises: Lecture 1 (`micrograd` — scalar autograd & backprop), Lecture 2 (`makemore` bigram LM & `torch.Tensor`), Lecture 3 (`makemore` Part 2 MLP), Lecture 4 (Activations, gradients & BatchNorm), Lecture 5 (Becoming a Backprop Ninja — manual tensor backprop), Lecture 6 (`WaveNet` hierarchical CNN), Lecture 7 (`Let's build GPT: from scratch, in code, spelled out`), and Lecture 8 (`Let's build the GPT Tokenizer`).
- **Verification Proof:** Extracted `TITLE: GitHub - karpathy/nn-zero-to-hero`; verbatim snippet: `"Lecture 1: The spelled-out intro to neural networks and backpropagation: building micrograd... Lecture 7: Let's build GPT: from scratch, in code, spelled out. Lecture 8: Let's build the GPT Tokenizer."`

### 26. nanochat (`karpathy/nanochat`)
- **Title:** nanochat: The best ChatGPT that $100 can buy
- **Author/Org & Year/Venue:** Andrej Karpathy (2025, GitHub)
- **URL:** https://github.com/karpathy/nanochat
- **Level / Category / Cost or License:** Open-Source LLM Full-Stack Harness (Intermediate/Advanced) | End-to-End LLM Pipeline | **MIT License** (`58.4k` stars, `8.2k` forks, 441 commits)
- **Verified Content Check:** Minimal, dependency-lite, single-node LLM training harness covering every major stage of building a ChatGPT-like model: tokenization, pretraining, finetuning, evaluation (`CORE` score & `val_bpb` Time-to-GPT-2 leaderboard), inference, and CLI/Web chat, controlled by a single `--depth` scaling dial (auto-computing width, heads, LR, and training horizon) so GPT-2 capability models train on an 8xH100 node for ~$48 (~2 hours) or ~$15 on spot.
- **Verification Proof:** Extracted `TITLE: GitHub - karpathy/nanochat`; verbatim snippet: `"Star 58.4k / Fork 8.2k... MIT license... it covers all major LLM stages including tokenization, pretraining, finetuning, evaluation, and inference."`

### 27. nanoGPT (`karpathy/nanoGPT`)
- **Title:** nanoGPT: The simplest, fastest repository for training/finetuning medium-sized GPTs
- **Author/Org & Year/Venue:** Andrej Karpathy (2022–2025, GitHub; preserved for posterity, succeeded by `nanochat` in Nov 2025)
- **URL:** https://github.com/karpathy/nanoGPT
- **Level / Category / Cost or License:** Open-Source Educational Codebase (Intermediate) | GPT Pretraining & Finetuning | **MIT License** (`LICENSE` file in repo)
- **Verified Content Check:** Ultra-readable rewrite of `minGPT` consisting of a ~300-line `train.py` training loop and ~300-line `model.py` GPT definition capable of training character-level Shakespeare GPTs in minutes, loading OpenAI GPT-2 weights (`124M` to `1.3B`), or reproducing GPT-2 (124M) on OpenWebText with `torch.compile()` and `bench.py` profiling.
- **Verification Proof:** Extracted `TITLE: GitHub - karpathy/nanoGPT`; verbatim snippet: `"Update Nov 2025 nanoGPT has a new and improved cousin called nanochat... train.py is a ~300-line boilerplate training loop and model.py a ~300-line GPT model definition, which can optionally load the GPT-2 weights from OpenAI."`

### 28. llm.c (`karpathy/llm.c`)
- **Title:** llm.c: LLM training in simple, raw C/CUDA
- **Author/Org & Year/Venue:** Andrej Karpathy & contributors (GitHub)
- **URL:** https://github.com/karpathy/llm.c
- **Level / Category / Cost or License:** Open-Source Systems Repo (Advanced) | Low-Level C/CUDA LLM Training & Kernels | **MIT License** (`31.1k` stars, `3.8k` forks, 1,536 commits)
- **Verified Content Check:** Trains LLMs (reproducing GPT-2 and GPT-3 miniseries) in pure C and CUDA without PyTorch or Python runtime dependencies (~7% faster than PyTorch Nightly), featuring a ~1,000-line CPU fp32 reference (`train_gpt2.c`), mainline CUDA trainer (`train_gpt2.cu`), parallel PyTorch reference (`train_gpt2.py`), a documented CUDA kernel library in `dev/cuda`, multi-node OpenMPI/NCCL scripts, and step-by-step tutorials (`doc/layernorm/layernorm.md`).
- **Verification Proof:** Extracted `TITLE: GitHub - karpathy/llm.c`; verbatim snippet: `"Star 31.1k / Fork 3.8k... MIT license... LLMs in simple, pure C/CUDA with no need for 245MB of PyTorch or 107MB of cPython... we have a simple reference CPU fp32 implementation in ~1,000 lines of clean code in one file train_gpt2.c."`

### 29. AI Engineering Book & Resources (`chiphuyen/aie-book`)
- **Title:** AI Engineering book and other resources
- **Author/Org & Year/Venue:** Chip Huyen (O'Reilly, 2025; ISBN 978-1801819312)
- **URL:** https://github.com/chiphuyen/aie-book
- **Level / Category / Cost or License:** Book Companion & Resource Repo (All Levels) | Applied AI Engineering Lifecycle | Free GitHub resources (`ToC.md`, `ToC.pdf`, `chapter-summaries.md`, `resources.md`, `prompt-examples.md`, `case-studies.md`, `misalignment.md`, `appendix.md`); full book published via O'Reilly
- **Verified Content Check:** Companion hub for *AI Engineering: Building Applications with Foundation Models*, contrasting AI engineering against traditional ML engineering (`DMLS`) and documenting end-to-end foundation model adaptation: prompt engineering, RAG/context construction, evaluation, parameter-efficient finetuning, latency/cost optimization, case studies, and alignment/misalignment pitfalls.
- **Verification Proof:** Extracted `TITLE: GitHub - chiphuyen/aie-book`; verbatim snippet: `"This book covers the end-to-end process of adapting foundation models to solve real-world problems... chapter-summaries.md / resources.md / prompt-examples.md / case-studies.md."`

### 30. Introduction to Machine Learning Interviews Book
- **Title:** Introduction to Machine Learning Interviews Book (MLIB)
- **Author/Org & Year/Venue:** Chip Huyen (2021)
- **URL:** https://huyenchip.com/ml-interviews-book/
- **Level / Category / Cost or License:** Open-Source Book | ML Roles, Interviews & Knowledge Checks | Free web edition (source repo at `chiphuyen/ml-interviews-book`)
- **Verified Content Check:** Two-part open book covering (Part I) ML roles (research vs. production, MLE vs. SWE vs. data scientist), company types, hiring pipelines, and preparation strategy, plus (Part II) 200+ leveled knowledge questions across math, CS algorithms, ML workflows, classical ML, deep learning/NLP/CV/RL, and 30 open-ended ML system design questions.
- **Verification Proof:** Extracted `TITLE: Introduction to Machine Learning Interviews Book · MLIB`; verbatim snippet: `"You can read the web-friendly version of the book here. You can find the source code on GitHub... The first part provides an overview of the machine learning interview process... check out my course CS 329S: Machine learning systems design."`

### 31. LLM Course (`mlabonne/llm-course`)
- **Title:** LLM Course: Course to get into Large Language Models (LLMs) with roadmaps and Colab notebooks
- **Author/Org & Year/Venue:** Maxime Labonne (GitHub)
- **URL:** https://github.com/mlabonne/llm-course
- **Level / Category / Cost or License:** Open Course, Roadmap & Colab Collection (Beginner to Advanced) | LLM Engineering & Fine-Tuning | Free open-source curriculum
- **Verified Content Check:** Structured into 3 tracks: 1. `LLM Fundamentals` (math, Python, neural networks), 2. `The LLM Scientist` (model architecture, pretraining, post-training, QLoRA fine-tuning with Axolotl/Unsloth/TRL, GPTQ/GGUF/EXL2/AWQ/HQQ quantization via AutoQuant, model merging via LazyMergekit, LLM AutoEval), and 3. `The LLM Engineer` (RAG, agents, evaluation, security/OWASP, DSPy, deployment).
- **Verification Proof:** Extracted `TITLE: GitHub - mlabonne/llm-course`; verbatim snippet: `"The LLM course is divided into three parts: 1. LLM Fundamentals is optional... 2. The LLM Scientist focuses on building the best possible LLMs using the latest techniques. 3. The LLM Engineer focuses on creating LLM-based applications and deploying them."`

### 32. Build a Large Language Model (From Scratch) (`rasbt/LLMs-from-scratch`)
- **Title:** LLMs-from-scratch: Implement a ChatGPT-like LLM in PyTorch from scratch, step by step
- **Author/Org & Year/Venue:** Sebastian Raschka (Manning, 2024; ISBN 9781633437166)
- **URL:** https://github.com/rasbt/LLMs-from-scratch
- **Level / Category / Cost or License:** Book Code Repository & Free Quizzes (Intermediate) | PyTorch LLM Implementation | Free open-source notebooks, scripts, and 170-page quiz PDF; companion book published by Manning
- **Verified Content Check:** Step-by-step PyTorch implementation organized by chapters with exercises and solutions: Ch 1 (Understanding LLMs), Ch 2 (`ch02.ipynb` Working with Text Data & Dataloader), Ch 3 (`ch03.ipynb` Coding Multi-Head Attention), Ch 4 (`ch04.ipynb` / `gpt.py` Implementing GPT from Scratch), Ch 5 (`ch05.ipynb` / `gpt_train.py` Pretraining on Unlabeled Data), Ch 6 (Finetuning for Text Classification), Ch 7 (Instruction Finetuning & `ollama_evaluate.py`), Appendix A (PyTorch intro), plus bonus folders implementing Llama 3.2, Qwen3/MoE, Gemma 3/4, and Reasoning RL.
- **Verification Proof:** Extracted `TITLE: GitHub - rasbt/LLMs-from-scratch`; verbatim snippet: `"Raschka, Sebastian. Build A Large Language Model (From Scratch). Manning, 2024. ISBN: 978-1633437166."` and full chapter notebook table (`ch02.ipynb`–`ch07.ipynb`).

### 33. Made With ML (`GokuMohandas/Made-With-ML`)
- **Title:** Made With ML: Learn how to develop, deploy and iterate on production-grade ML applications
- **Author/Org & Year/Venue:** Goku Mohandas / Anyscale (GitHub & `madewithml.com`)
- **URL:** https://github.com/GokuMohandas/Made-With-ML
- **Level / Category / Cost or License:** Open Course & Production Codebase (Intermediate) | MLOps & Production ML Engineering | Free open-source curriculum & code
- **Verified Content Check:** End-to-end production ML engineering workflow transitioning from interactive Jupyter exploration (`notebooks/madewithml.ipynb`) to modular software-engineered Python scripts (`madewithml/tune.py`, `predict.py`, `serve.py`), MLflow experiment tracking, distributed Ray training/tuning/serving, pre-commit hooks, testing, and GitHub Actions CI/CD workloads (`deploy/jobs/workloads.yaml`).
- **Verification Proof:** Extracted `TITLE: GitHub - GokuMohandas/Made-With-ML`; verbatim snippet: `"Learn how to combine machine learning with software engineering to design, develop, deploy and iterate on production-grade ML applications... In this course, we'll go from experimentation (design + development) to production (deployment + iteration)."`

### 34. Prompt Engineering Guide (`dair-ai/Prompt-Engineering-Guide`)
- **Title:** Prompt Engineering Guide
- **Author/Org & Year/Venue:** DAIR.AI — Elvis Saravia (2022–ongoing, GitHub & `promptingguide.ai`)
- **URL:** https://github.com/dair-ai/Prompt-Engineering-Guide
- **Level / Category / Cost or License:** Open Documentation & Guide (Beginner to Advanced) | Prompt Engineering, Context Engineering, RAG & Agents | Free open-source Nextra docs & notebooks (optional paid courses via DAIR.AI Academy)
- **Verified Content Check:** Comprehensive open reference covering LLM settings, prompt elements, zero-shot and few-shot prompting, Chain-of-Thought (CoT), Self-Consistency, Generated Knowledge, Prompt Chaining, Tree of Thoughts (ToT), RAG, ReAct, PAL, ART, context engineering, and AI agent papers, tools, and lectures.
- **Verification Proof:** Extracted `TITLE: GitHub - dair-ai/Prompt-Engineering-Guide`; verbatim snippet: `"Guides, papers, lessons, notebooks and resources for prompt engineering, context engineering, RAG, and AI Agents... author = {Saravia, Elvis}, journal = {https://github.com/dair-ai/Prompt-Engineering-Guide}."`

### 35. Advanced RAG Techniques (`NirDiamant/RAG_Techniques`)
- **Title:** Advanced RAG Techniques: Elevating Your Retrieval-Augmented Generation Systems
- **Author/Org & Year/Venue:** Nir Diamant (GitHub)
- **URL:** https://github.com/NirDiamant/RAG_Techniques
- **Level / Category / Cost or License:** Open Notebook Curriculum (Intermediate/Advanced) | Retrieval-Augmented Generation (RAG) | Free open-source repository of 42+ runnable notebooks
- **Verified Content Check:** 42+ self-contained Jupyter notebooks implementing RAG techniques from fundamentals to advanced architectures: Simple RAG, CSV RAG, Chunk Sizing, Query Transformations, HyDE, Hypothetical Prompt Embeddings (HyPE), Context Enrichment, Semantic Chunking, Contextual Compression, Document Augmentation, Fusion Retrieval, Intelligent Reranking, Multi-faceted Filtering, Hierarchical Indices, Dartboard Retrieval, Multi-modal Retrieval, Feedback Loops, Adaptive Retrieval, Explainable Retrieval, MemoRAG, and evaluation (`DeepEval`, `GroUSE`, `End-to-End RAG Evaluation`, `Open-RAG-Eval`).
- **Verification Proof:** Extracted `TITLE: GitHub - NirDiamant/RAG_Techniques`; verbatim snippet: `"A community-driven hub of 42+ runnable notebooks covering RAG techniques from foundational to cutting-edge - the intuition, the code, and the references to build more accurate, context-rich retrieval systems."`

### 36. GenAI Agents (`NirDiamant/GenAI_Agents`)
- **Title:** GenAI Agents: Comprehensive Repository for Development and Implementation
- **Author/Org & Year/Venue:** Nir Diamant (GitHub; updated 2026-10-31 for LangChain 1.x / LangGraph 1.x)
- **URL:** https://github.com/NirDiamant/GenAI_Agents
- **Level / Category / Cost or License:** Open Notebook Curriculum (Beginner to Advanced) | Generative AI Agents & Multi-Agent Systems | Free open-source collection of 64+ tutorials
- **Verified Content Check:** 64+ runnable agent implementations progressing from simple conversational bots to multi-agent and self-improving architectures (`all_agents_tutorials/`): trace-based agent evaluation, Thinking Budgets From Scratch, Reflection From Scratch, Plan Then Execute From Scratch, Skills From Scratch, Designing Tools for Agents, controllable deterministic-graph RAG agents, QA/testing agents, and systematic review automation.
- **Verification Proof:** Extracted `TITLE: GitHub - NirDiamant/GenAI_Agents`; verbatim snippet: `"Recently added: Thinking Budgets From Scratch, Reflection From Scratch, Plan Then Execute From Scratch, Skills From Scratch, Designing Tools for Agents | 64 tutorials and growing."`

### 37. RAG From Scratch (`langchain-ai/rag-from-scratch`)
- **Title:** RAG From Scratch
- **Author/Org & Year/Venue:** LangChain (`langchain-ai`, GitHub)
- **URL:** https://github.com/langchain-ai/rag-from-scratch
- **Level / Category / Cost or License:** Open Tutorial Repo (Beginner to Intermediate) | Retrieval-Augmented Generation | Free open-source notebooks + companion YouTube playlist (`10.3k` stars, `2.4k` forks)
- **Verified Content Check:** Structured progression of Jupyter notebooks (`rag_from_scratch_1_to_4.ipynb`, `5_to_9.ipynb`, `10_and_11.ipynb`, `12_to_14.ipynb`, `15_to_18.ipynb`) teaching indexing, query translation/routing, retrieval, and generation from scratch alongside video walkthroughs.
- **Verification Proof:** Extracted `TITLE: GitHub - langchain-ai/rag-from-scratch`; verbatim snippet: `"Star10.3k / Fork2.4k... These notebooks accompany a video playlist that builds up an understanding of RAG from scratch, starting with the basics of indexing, retrieval, and generation."`

### 38. AI Engineer Roadmap (`roadmap.sh/ai-engineer`)
- **Title:** AI Engineer Roadmap (2026)
- **Author/Org & Year/Venue:** roadmap.sh (`kamranahmedse/developer-roadmap` ecosystem)
- **URL:** https://roadmap.sh/ai-engineer
- **Level / Category / Cost or License:** Interactive Career & Skill Roadmap (All Levels) | AI Application Engineering | Free public web roadmap, project ideas, and downloadable PDF (`https://roadmap.sh/pdfs/roadmaps/ai-engineer.pdf`; project notes `374K` GitHub stars)
- **Verified Content Check:** Step-by-step learning path covering prerequisites (Frontend/Backend/Full-Stack), Pre-trained Models (capabilities, context length, closed vs. open source), AI Safety & Ethics (prompt injection, adversarial testing, bias/fairness, privacy), Embeddings & Vector Databases (semantic search, Chroma/Pinecone/Weaviate/FAISS/LanceDB/Qdrant), RAG & Implementation, AI Agents (tool use, ReAct), Multimodal AI (vision, audio, TTS/STT), and AI development tools.
- **Verification Proof:** Extracted `TITLE: AI Engineer Roadmap`; verbatim snippet: `"Step by step guide to becoming an AI Engineer in 2026... An AI Engineer uses pre-trained models and existing AI tools to improve user experiences... 374K GitHub Stars."`

### 39. Applied LLMs: What We've Learned From A Year of Building with LLMs
- **Title:** What We've Learned From A Year of Building with LLMs — Applied LLMs
- **Author/Org & Year/Venue:** Eugene Yan, Bryan Bischof, Charles Frye, Hamel Husain, Jason Liu, Shreya Shankar (June 8, 2024)
- **URL:** https://applied-llms.org/
- **Level / Category / Cost or License:** Open Production Playbook (Practitioner / Lead) | Production LLM Engineering, Evals & Org Strategy | Free open-access long-form guide
- **Verified Content Check:** Three-part practitioner reference: **1. Tactical** (Prompting, Information Retrieval / RAG vs. hybrid search vs. long-context vs. finetuning, Flow Engineering, Evaluation unit tests & LLM-as-a-judge, Guardrails), **2. Operational** (Data quality & skew monitoring, logging daily samples, choosing the smallest effective model, structured output via Instructor/Outlines, risk tolerance), and **3. Strategic** (no GPU before PMF, compounding eval/data flywheels, architecture vs. FOMO).
- **Verification Proof:** Extracted `TITLE: What We’ve Learned From A Year of Building with LLMs – Applied LLMs`; verbatim snippet: `"A practical guide to building successful LLM products, covering the tactical, operational, and strategic. Authors: Eugene Yan, Bryan Bischof, Charles Frye, Hamel Husain, Jason Liu, Shreya Shankar. June 8, 2024."`

### 40. OWASP Top 10 for LLM and GenAI Applications (2026)
- **Title:** OWASP Top 10 for LLM and GenAI (Version 2026)
- **Author/Org & Year/Venue:** OWASP GenAI Security Project (published August 4, 2026; Version 2026 DOI `10.5281/zenodo.22109015`)
- **URL:** https://genai.owasp.org/initiatives/top-10-for-llm-and-genai/
- **Level / Category / Cost or License:** Industry Security Standard & Reference (All Production Engineers) | LLM & Agentic AI Security | Free & Open under **CC-BY-SA 4.0** (canonical Markdown source verified at `https://github.com/GenAI-Security-Project/GenAI-LLM-Top10`)
- **Verified Content Check:** Defines the 10 critical security risks for LLM, GenAI, and agentic systems in the 2026 release: `LLM01:2026 Prompt Injection`, `LLM02:2026 Sensitive Information Disclosure`, `LLM03:2026 Excessive Agency`, `LLM04:2026 Supply Chain`, `LLM05:2026 Data and Model Poisoning`, `LLM06:2026 Unbounded Consumption`, `LLM07:2026 Misinformation`, `LLM08:2026 Hidden Context Exposure`, `LLM09:2026 Vector and Embedding Weaknesses`, and `LLM10:2026 Improper Output Handling`, complete with incident analysis, mitigations, and framework mappings.
- **Verification Proof:** Extracted `TITLE: Top 10 for LLM and GenAI - OWASP Gen AI Security Project` and `GenAI-LLM-Top10` README; verbatim snippet: `"Current release: 2026 — published August 4, 2026... 01. LLM01:2026 Prompt Injection ... 10. LLM10:2026 Improper Output Handling."`

### 41. Evidently AI: Open-Source ML & LLM Observability Framework (`evidentlyai/evidently`)
- **Title:** Evidently: An open-source framework to evaluate, test, and monitor ML and LLM-powered systems
- **Author/Org & Year/Venue:** Evidently AI (GitHub + companion guide updated May 19, 2026)
- **URL:** https://github.com/evidentlyai/evidently
- **Level / Category / Cost or License:** Open-Source Framework & Guide (Intermediate) | LLM Evals, Monitoring & Data Quality | **Apache-2.0 License** (`8.0k` stars, `948` forks, 2,798 commits; companion guide verified at `https://www.evidentlyai.com/llm-guide/llm-evaluation`)
- **Verified Content Check:** Open-source Python library providing 100+ metrics to evaluate, test, and monitor tabular ML and GenAI/LLM systems from experiments to production, paired with Evidently's beginner guide explaining LLM model evals vs. LLM product evals, ground-truth vs. reference-free evals, LLM-as-a-judge, edge-case testing, and online production guardrails/observability.
- **Verification Proof:** Extracted `TITLE: GitHub - evidentlyai/evidently`; verbatim snippet: `"8.0k stars / 948 forks / Apache-2.0 license... Evidently is an open-source Python library to evaluate, test, and monitor ML and LLM systems—from experiments to production."`

### 42. Context Engineering Intro (`coleam00/context-engineering-intro`)
- **Title:** Context Engineering Intro
- **Author/Org & Year/Venue:** Cole Medin (`coleam00`, GitHub)
- **URL:** https://github.com/coleam00/context-engineering-intro
- **Level / Category / Cost or License:** Open Template & Methodology Repo (Beginner to Advanced) | Context Engineering for AI Coding Agents | Free open-source GitHub repository
- **Verified Content Check:** Template and systematic workflow contrasting prompt engineering against context engineering (providing comprehensive rules, examples, patterns, and validation): includes `CLAUDE.md` project guidelines, `examples/` pattern folder, `INITIAL.md` feature specification, and Product Requirements Prompt (PRP) workflows (`/generate-prp` and `/execute-prp`) with step-by-step validation loops.
- **Verification Proof:** Extracted `TITLE: GitHub - coleam00/context-engineering-intro`; verbatim snippet: `"A comprehensive template for getting started with Context Engineering - the discipline of engineering context for AI coding assistants so they have the information necessary to get the job done end to end."`

### 43. DSPy (`stanfordnlp/dspy`)
- **Title:** DSPy: Programming—not prompting—Foundation Models
- **Author/Org & Year/Venue:** Stanford NLP (Omar Khattab, Arnav Singhvi, Keshav Santhanam, Percy Liang, Christopher Potts, Matei Zaharia et al.; GitHub)
- **URL:** https://github.com/stanfordnlp/dspy
- **Level / Category / Cost or License:** Open-Source Framework (Intermediate/Advanced) | Declarative LM Programming & Prompt Optimization | **MIT License** (4,381+ commits, `dspy.ai` docs)
- **Verified Content Check:** Declarative Self-improving Python framework replacing brittle hand-crafted prompts with composable Python signatures and modules, featuring automatic compilers/optimizers to optimize both prompts and weights across classifiers, sophisticated RAG pipelines, and multi-step agent loops.
- **Verification Proof:** Extracted `TITLE: GitHub - stanfordnlp/dspy`; verbatim snippet: `"DSPy is the framework for programming—rather than prompting—language models. It allows you to iterate fast on building modular AI systems and offers algorithms for optimizing their prompts and weights."`

### 44. vLLM (`vllm-project/vllm`)
- **Title:** vLLM: A high-throughput and memory-efficient inference and serving engine for LLMs
- **Author/Org & Year/Venue:** vLLM Project (originally developed at UC Berkeley Sky Computing Lab; Kwon et al., arXiv:2309.06180; 2,000+ contributors)
- **URL:** https://github.com/vllm-project/vllm
- **Level / Category / Cost or License:** Open-Source Production Serving Engine (Intermediate/Advanced) | High-Throughput LLM Inference | Free open-source project (`docs.vllm.ai`)
- **Verified Content Check:** Production LLM serving engine implementing PagedAttention for KV-cache memory management, continuous batching, chunked prefill, prefix caching, CUDA/HIP graphs, quantization (`FP8`, `MXFP8/MXFP4`, `INT8`, `INT4`, `GPTQ/AWQ`, `GGUF`), FlashAttention/FlashInfer/Triton kernels, speculative decoding (`EAGLE`, `n-gram`), tensor/pipeline/expert/context parallelism, structured outputs, tool calling, OpenAI-compatible API server, and multi-LoRA serving across 200+ model architectures.
- **Verification Proof:** Extracted `TITLE: GitHub - vllm-project/vllm`; verbatim snippet: `"Originally developed in the Sky Computing Lab at UC Berkeley, vLLM has grown into one of the most active open-source AI projects built and maintained by a diverse community... from over 2000 contributors."`

### 45. LlamaIndex (`run-llama/llama_index`)
- **Title:** LlamaIndex: Document processing and data framework for AI
- **Author/Org & Year/Venue:** LlamaIndex (`run-llama`, Jerry Liu et al., GitHub; DOI `10.5281/zenodo.1234`)
- **URL:** https://github.com/run-llama/llama_index
- **Level / Category / Cost or License:** Open-Source Framework & Toolkit (Beginner to Advanced) | Data Ingestion, RAG & Document Agents | Open-source `llama-index` / `llama-index-core` Python framework (alongside cloud/enterprise LlamaParse platform)
- **Verified Content Check:** Modular Python data framework (`llama-index-core` + pluggable integrations) offering a high-level 5-line API for beginners and low-level customization for ingestion, indexing, RAG pipelines, document splitting, and event-driven `Workflows` for building document agents.
- **Verification Proof:** Extracted `TITLE: GitHub - run-llama/llama_index`; verbatim snippet: `"LlamaIndex Framework (by LlamaIndex, the company behind LlamaParse) is an open-source framework... Our high-level API allows beginner users to use LlamaIndex to ingest and query their data in 5 lines of code."`

### 46. LLM Visualization (`bbycroft/llm-viz`)
- **Title:** LLM Visualization: 3D Visualization of a GPT-style LLM
- **Author/Org & Year/Venue:** Brendan Bycroft (GitHub; powers `bbycroft.net/llm`)
- **URL:** https://github.com/bbycroft/llm-viz
- **Level / Category / Cost or License:** Open-Source Interactive Visualizer (Beginner to Intermediate) | Transformer Architecture Internals | **MIT License** (`5.6k` stars, `666` forks, 340 commits)
- **Verified Content Check:** Interactive 3D WebGL model displaying a full working GPT-style LLM inference forward pass (topology matching GPT-2 / GPT-3), including a live tiny `minGPT` sorting model (letters A, B, C) and visualization support for GPT-2-scale layer dimensions.
- **Verification Proof:** Extracted `TITLE: GitHub - bbycroft/llm-viz`; verbatim snippet: `"5.6k stars / 666 forks / MIT license... This project displays a 3D model of a working implementation of a GPT-style network. That is, the network topology that's used in OpenAI's GPT-2, GPT-3."`

### 47. Awesome Generative AI Guide (`aishwaryanr/awesome-generative-ai-guide`)
- **Title:** awesome-generative-ai-guide
- **Author/Org & Year/Venue:** Aishwarya Naresh Reganti (GitHub)
- **URL:** https://github.com/aishwaryanr/awesome-generative-ai-guide
- **Level / Category / Cost or License:** Open Curated Hub & Course Collection (All Levels) | GenAI Research, Free Courses & Interview Prep | **MIT License** (`29.9k` stars, `6.0k` forks, 507 commits)
- **Verified Content Check:** Structured by user goal ("I want to use AI" vs. "I want to build AI systems" with 101-to-301 paths) inside `topics/` (`foundations.md`, prompting & context) and `free_courses/`, including *Applied LLMs Mastery (2024 edition)* (11-week foundational track) and *AI Evals for Everyone* (10 chapters on evaluation), plus interview resources and notebooks.
- **Verification Proof:** Extracted `TITLE: GitHub - aishwaryanr/awesome-generative-ai-guide`; verbatim snippet: `"29.9k stars / 6.0k forks / MIT license... AI Evals for Everyone (certified): 10 chapters on evaluation... Applied LLMs Mastery (2024 edition): an 11-week foundational..."`
