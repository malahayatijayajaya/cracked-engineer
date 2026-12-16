# Part 3: Verified Foundational & Frontier AI/ML/LLM Research Papers & Journal Articles

**Verification Scope:** 32 distinct, zero-duplicate foundational and frontier AI/ML/LLM papers and peer-reviewed journal articles verified one-by-one via `tavily_search` and `tavily_extract` on `2026-12-16`. Every title, author list, venue/journal, volume/issue/identifier, URL, summary, and verification proof below is directly grounded in extracted primary pages (`arxiv.org`, `ar5iv.labs.arxiv.org`, `nature.com`, `pubmed.ncbi.nlm.nih.gov`, `link.springer.com`, `jmlr.org`, `proceedings.mlr.press`, `aclanthology.org`, `proceedings.neurips.cc`, `neurips.cc`, `openaccess.thecvf.com`, `cdn.openai.com`, `ai.meta.com`, `stat.berkeley.edu`, `proceedingsoftheieee.ieee.org`).

---

## Section 1: Classic ML, Deep Learning & Journal Milestones (10 Papers)

1. **Deep learning**
   - **Title:** Deep learning
   - **Authors:** Yann LeCun, Yoshua Bengio, Geoffrey Hinton
   - **Year & Venue/Journal:** 2015 (*Nature*, Vol. 521, Issue 7553, pp. 436–444, published 28 May 2015; DOI: `10.1038/nature14539`; PMID: `26017442`)
   - **URL:** https://www.nature.com/articles/nature14539 (open metadata/abstract mirror verified at https://pubmed.ncbi.nlm.nih.gov/26017442)
   - **Level / Category / Cost or License:** Foundational Survey / Peer-Reviewed Journal Review Article / Subscription content on Nature (preview + figures; full abstract & MeSH metadata open on PubMed)
   - **Verified Content Check:** Reviews computational models composed of multiple processing layers that learn hierarchical data representations at multiple abstraction levels via backpropagation. Covers breakthroughs achieved by deep convolutional networks on images, video, speech, and audio, alongside recurrent neural networks on sequential data such as text and speech, as well as applications in object detection, drug discovery, and genomics.
   - **Verification Proof:** Extracted `Nature · 2015-05-28 · 521(7553):436-44 · DOI: 10.1038/nature14539 · PMID: 26017442`. Verbatim abstract excerpt: *"Deep learning allows computational models that are composed of multiple processing layers to learn representations of data with multiple levels of abstraction... Deep learning discovers intricate structure in large data sets by using the backpropagation algorithm to indicate how a machine should change its internal parameters that are used to compute the representation in each layer from the representation in the previous layer."*

2. **Gradient-based learning applied to document recognition**
   - **Title:** Gradient-Based Learning Applied to Document Recognition
   - **Authors:** Yann LeCun, Léon Bottou, Yoshua Bengio, Patrick Haffner
   - **Year & Venue/Journal:** 1998 (*Proceedings of the IEEE*, Vol. 86, No. 11, pp. 2278–2324, November 1998; DOI: `10.1109/5.726791`; HAL ID: `hal-03926082`)
   - **URL:** https://proceedingsoftheieee.ieee.org/gradient-based-learning-applied-to-document-recognition (full open-access archival PDF verified at https://ailibrary.s3.amazonaws.com/Gradient-based+learning+applied+to+document+recognition+-+LeCun.pdf and author publication index at http://yann.lecun.com/exdb/publis)
   - **Level / Category / Cost or License:** Foundational Vision & Sequence Paper / Peer-Reviewed Journal Article / Open Abstract on Proceedings of the IEEE; Free Archival PDF (`hal-03926082`)
   - **Verified Content Check:** Reviews and benchmarks gradient-based learning methods for handwritten character and digit recognition, demonstrating that convolutional neural networks (CNNs, including LeNet-5) handle 2D shape variability and outperform competing approaches with minimal preprocessing. Introduces Graph Transformer Networks (GTNs) to globally train multimodule document recognition systems (field extraction, segmentation, recognition, and language modeling) end-to-end, including a commercial bank cheque reader processing millions of cheques per day.
   - **Verification Proof:** Extracted IEEE header `Published in November 1998` and HAL citation `Proceedings of the IEEE, 1998, 86 (11), pp.2278-2324. 10.1109/5.726791. hal-03926082`. Verbatim excerpt: *"Convolutional neural networks, which are specifically designed to deal with the variability of 2D shapes, are shown to outperform all other techniques... A new learning paradigm, called graph transformer networks (GTN), allows such multimodule systems to be trained globally using gradient-based methods so as to minimize an overall performance measure."*

3. **Random Forests**
   - **Title:** Random Forests
   - **Authors:** Leo Breiman
   - **Year & Venue/Journal:** 2001 (*Machine Learning*, Vol. 45, pp. 5–32, Kluwer Academic Publishers; DOI: `10.1023/A:1010933404324`)
   - **URL:** https://link.springer.com/article/10.1023/A:1010933404324 (author technical report PDF verified at https://www.stat.berkeley.edu/~breiman/randomforest2001.pdf)
   - **Level / Category / Cost or License:** Foundational Ensemble ML / Peer-Reviewed Journal Article / SpringerLink Full Text & Free Author PDF (`stat.berkeley.edu`)
   - **Verified Content Check:** Defines random forests as an ensemble of tree predictors each depending on an independently sampled random vector with identical distribution across trees. Proves almost-sure convergence of generalization error as the number of trees grows, shows generalization error depends on individual tree strength and inter-tree correlation, demonstrates competitive error rates vs. Adaboost with higher robustness to label noise via random feature selection at splits, and introduces internal out-of-bag estimates for error, strength, correlation, and variable importance across classification and regression.
   - **Verification Proof:** Extracted Springer header `Machine Learning, 45, 5–32, 2001 © 2001 Kluwer Academic Publishers... LEO BREIMAN, Statistics Department, University of California, Berkeley, CA 94720, Editor: Robert E. Schapire`. Verbatim excerpt: *"The generalization error for forests converges a.s. to a limit as the number of trees in the forest becomes large... Using a random selection of features to split each node yields error rates that compare favorably to Adaboost (Y. Freund & R. Schapire...), but are more robust with respect to noise."*

4. **Long Short-Term Memory**
   - **Title:** Long short-term memory
   - **Authors:** Sepp Hochreiter, Jürgen Schmidhuber
   - **Year & Venue/Journal:** 1997 (*Neural Computation*, Vol. 9, Issue 8, pp. 1735–1780, published 15 November 1997; DOI: `10.1162/neco.1997.9.8.1735`; PMID: `9377276`)
   - **URL:** https://pubmed.ncbi.nlm.nih.gov/9377276
   - **Level / Category / Cost or License:** Foundational Sequence Architecture / Peer-Reviewed Journal Article / Open Abstract & Bibliographic Metadata on PubMed
   - **Verified Content Check:** Addresses the vanishing/decaying error backflow problem in recurrent backpropagation identified by Hochreiter (1991). Introduces the Long Short-Term Memory (LSTM) architecture, combining constant error carousels (enforcing constant error flow) with multiplicative input and output gate units and truncated gradients. Achieves `O(1)` computational complexity per time step and weight, bridging minimal time lags exceeding 1,000 discrete steps and outperforming RTRL, BPTT, Elman nets, recurrent cascade correlation, and neural sequence chunking.
   - **Verification Proof:** Extracted `Neural computation · 1997-11-15 · 9(8):1735-80 · DOI: 10.1162/neco.1997.9.8.1735 · PMID: 9377276`. Verbatim abstract excerpt: *"Truncating the gradient where this does not do harm, LSTM can learn to bridge minimal time lags in excess of 1000 discrete-time steps by enforcing constant error flow through constant error carousels within special units... LSTM is local in space and time; its computational complexity per time step and weight is O(1)."*

5. **Dropout: A Simple Way to Prevent Neural Networks from Overfitting**
   - **Title:** Dropout: A Simple Way to Prevent Neural Networks from Overfitting
   - **Authors:** Nitish Srivastava, Geoffrey Hinton, Alex Krizhevsky, Ilya Sutskever, Ruslan Salakhutdinov
   - **Year & Venue/Journal:** 2014 (*Journal of Machine Learning Research (JMLR)*, Vol. 15, Issue 56, pp. 1929–1958)
   - **URL:** https://jmlr.org/papers/v15/srivastava14a.html
   - **Level / Category / Cost or License:** Foundational Regularization Method / Peer-Reviewed Journal Article / Open Access (`JMLR`)
   - **Verified Content Check:** Tackles overfitting in deep neural networks with large parameter counts by randomly dropping units and their connections during training, preventing excessive unit co-adaptation. Training samples from an exponential number of thinned sub-networks; at test time, prediction averaging across thinned networks is approximated by a single unthinned network with scaled-down weights. Demonstrates strong accuracy improvements across vision, speech recognition, document classification, and computational biology benchmarks.
   - **Verification Proof:** Extracted JMLR metadata `Nitish Srivastava, Geoffrey Hinton, Alex Krizhevsky, Ilya Sutskever, Ruslan Salakhutdinov; 15(56):1929−1958, 2014`. Verbatim abstract excerpt: *"The key idea is to randomly drop units (along with their connections) from the neural network during training. This prevents units from co-adapting too much... At test time, it is easy to approximate the effect of averaging the predictions of all these thinned networks by simply using a single unthinned network that has smaller weights."*

6. **Adam: A Method for Stochastic Optimization**
   - **Title:** Adam: A Method for Stochastic Optimization
   - **Authors:** Diederik P. Kingma, Jimmy Lei Ba
   - **Year & Venue/Journal:** 2015 (ICLR 2015; arXiv submitted 22 Dec 2014, v9 revised 30 Jan 2017; `arXiv:1412.6980`)
   - **URL:** https://arxiv.org/abs/1412.6980 (full paper PDF verified at https://arxiv.org/pdf/1412.6980 and HTML at https://arxiv.org/html/1412.6980v2)
   - **Level / Category / Cost or License:** Foundational Optimization Algorithm / Peer-Reviewed Conference Paper (ICLR 2015) / Open Preprint (Free PDF & HTML on arXiv)
   - **Verified Content Check:** Introduces Adam, a first-order gradient-based optimizer for stochastic objective functions using adaptive estimates of first- and second-order moments with initialization bias correction. Designed for large datasets/parameter spaces, non-stationary objectives, and noisy or sparse gradients while remaining invariant to diagonal gradient rescaling. Provides online convex optimization regret bounds, empirical comparisons against SGD/AdaGrad/RMSProp, and introduces the infinity-norm variant AdaMax (default hyperparameters `alpha = 0.001`, `beta1 = 0.9`, `beta2 = 0.999`, `epsilon = 10^-8`).
   - **Verification Proof:** Extracted header `Published as a conference paper at ICLR 2015` and `arXiv:1412.6980`. Verbatim excerpt: *"We introduce Adam, an algorithm for first-order gradient-based optimization of stochastic objective functions, based on adaptive estimates of lower-order moments. The method is straightforward to implement, is computationally efficient, has little memory requirements, is invariant to diagonal rescaling of the gradients..."*

7. **Batch Normalization: Accelerating Deep Network Training by Reducing Internal Covariate Shift**
   - **Title:** Batch Normalization: Accelerating Deep Network Training by Reducing Internal Covariate Shift
   - **Authors:** Sergey Ioffe, Christian Szegedy
   - **Year & Venue/Journal:** 2015 (*Proceedings of the 32nd International Conference on Machine Learning (ICML 2015)*, Lille, France; JMLR: W&CP Vol. 37; `arXiv:1502.03167`)
   - **URL:** https://proceedings.mlr.press/v37/ioffe15.pdf (identical Google Research archival PDF verified at https://static.googleusercontent.com/media/research.google.com/en//pubs/archive/43442.pdf)
   - **Level / Category / Cost or License:** Foundational Architectural Normalization / Peer-Reviewed Conference Paper (ICML 2015 / PMLR) / Open Access PDF
   - **Verified Content Check:** Identifies internal covariate shift—changes in layer input distributions as preceding layer parameters update—as a major impediment requiring small learning rates and careful initialization. Proposes differentiating through mini-batch mean/variance normalization with learned scale (`gamma`) and shift (`beta`) embedded inside the network. Enables much higher learning rates, reduces sensitivity to initialization, reduces or removes Dropout requirements, achieves matching accuracy in 14x fewer training steps, and reaches 4.82% top-5 test error on ImageNet via an ensemble.
   - **Verification Proof:** Extracted PMLR header `Proceedings of the 32 nd International Conference on Machine Learning, Lille, France, 2015. JMLR: W&CP volume 37`. Verbatim abstract excerpt: *"Applied to a state-of-the-art image classification model, Batch Normalization achieves the same accuracy with 14 times fewer training steps, and beats the original model by a significant margin. Using an ensemble of batch-normalized networks, we improve upon the best published result on ImageNet classification: reaching 4.82% top-5 test error, exceeding the accuracy of human raters."*

8. **Deep Residual Learning for Image Recognition (ResNet)**
   - **Title:** Deep Residual Learning for Image Recognition
   - **Authors:** Kaiming He, Xiangyu Zhang, Shaoqing Ren, Jian Sun
   - **Year & Venue/Journal:** 2016 (*Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition (CVPR)*, June 2016; ILSVRC & COCO 2015)
   - **URL:** https://openaccess.thecvf.com/content_cvpr_2016/html/He_Deep_Residual_Learning_CVPR_2016_paper.html
   - **Level / Category / Cost or License:** Foundational Vision Architecture / Peer-Reviewed Conference Paper (CVPR 2016) / Open Access (`CVF Open Access`)
   - **Verified Content Check:** Resolves optimization degradation in very deep networks by reformulating layers to learn residual functions `F(x)` referenced to layer inputs via shortcut skip connections rather than unreferenced mappings. Evaluates residual networks up to 152 layers on ImageNet (8x deeper than VGG nets yet lower complexity) and 100/1000 layers on CIFAR-10. An ensemble reaches 3.57% error on the ImageNet test set (1st place in ILSVRC 2015 classification), delivers a 28% relative improvement on COCO object detection, and underpins 1st-place entries across ImageNet detection/localization and COCO detection/segmentation.
   - **Verification Proof:** Extracted CVF BibTeX & metadata (`Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition (CVPR), June 2016`). Verbatim abstract excerpt: *"On the ImageNet dataset we evaluate residual nets with a depth of up to 152 layers---8x deeper than VGG nets but still having lower complexity. An ensemble of these residual nets achieves 3.57% error on the ImageNet test set. This result won the 1st place on the ILSVRC 2015 classification task... we obtain a 28% relative improvement on the COCO object detection dataset."*

9. **Efficient Estimation of Word Representations in Vector Space (Word2Vec)**
   - **Title:** Efficient Estimation of Word Representations in Vector Space
   - **Authors:** Tomas Mikolov, Kai Chen, Greg Corrado, Jeffrey Dean
   - **Year & Venue/Journal:** 2013 (`arXiv:1301.3781`; v3 dated 7 Sep 2013; DOI: `10.48550/arXiv.1301.3781`)
   - **URL:** https://arxiv.org/pdf/1301.3781 (arXiv abstract record verified at https://arxiv.org/abs/1301.3781)
   - **Level / Category / Cost or License:** Foundational Representation Learning / Preprint / Open Access PDF (arXiv)
   - **Verified Content Check:** Proposes two computationally lightweight model architectures (CBOW and Skip-gram) to learn continuous dense vector representations of words from massive text corpora. Evaluates representation quality on syntactic and semantic word-similarity and analogy tasks against prior neural network language models, showing substantial accuracy gains at far lower compute cost—training high-quality word vectors from a 1.6 billion word dataset in under one day.
   - **Verification Proof:** Extracted `arXiv:1301.3781v3 [cs.CL] 7 Sep 2013` and `https://doi.org/10.48550/arXiv.1301.3781`. Verbatim abstract excerpt: *"We propose two novel model architectures for computing continuous vector representations of words from very large data sets... i.e. it takes less than a day to learn high quality word vectors from a 1.6 billion words data set. Furthermore, we show that these vectors provide state-of-the-art performance on our test set for measuring syntactic and semantic word similarities."*

10. **Neural Machine Translation by Jointly Learning to Align and Translate**
    - **Title:** Neural Machine Translation by Jointly Learning to Align and Translate
    - **Authors:** Dzmitry Bahdanau, KyungHyun Cho, Yoshua Bengio
    - **Year & Venue/Journal:** 2015 (ICLR 2015; arXiv submitted 1 Sep 2014, v7 revised 19 May 2016; `arXiv:1409.0473`)
    - **URL:** https://arxiv.org/abs/1409.0473 (conference PDF verified at https://arxiv.org/pdf/1409.0473 and HTML at https://arxiv.org/html/1409.0473v6)
    - **Level / Category / Cost or License:** Foundational Attention Mechanism / Peer-Reviewed Conference Paper (ICLR 2015) / Open Access Preprint (arXiv)
    - **Verified Content Check:** Identifies the fixed-length context vector bottleneck in basic sequence-to-sequence encoder-decoder neural machine translation models. Introduces a soft-alignment (additive attention) mechanism allowing the decoder to dynamically search and weight relevant source-sentence hidden states for each target word without hard segmentation. Achieves translation performance comparable to state-of-the-art phrase-based SMT on English-to-French translation while producing interpretable soft alignments.
    - **Verification Proof:** Extracted PDF header `Published as a conference paper at ICLR 2015` and `arXiv:1409.0473` (`v1` 1 Sep 2014, `v7` 19 May 2016). Verbatim abstract excerpt: *"we conjecture that the use of a fixed-length vector is a bottleneck in improving the performance of this basic encoder-decoder architecture, and propose to extend this by allowing a model to automatically (soft-)search for parts of a source sentence that are relevant to predicting a target word, without having to form these parts as a hard segment explicitly."*

---

## Section 2: Transformers, Pretraining, Scaling Laws & Efficient Architectures (12 Papers)

11. **Attention Is All You Need**
    - **Title:** Attention Is All You Need
    - **Authors:** Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Łukasz Kaiser, Illia Polosukhin
    - **Year & Venue/Journal:** 2017 (*Advances in Neural Information Processing Systems 30 (NIPS 2017)*; arXiv submitted 12 Jun 2017, v7 revised 2 Aug 2023; `arXiv:1706.03762`)
    - **URL:** https://arxiv.org/abs/1706.03762 (official NeurIPS proceedings record verified at https://proceedings.neurips.cc/paper/7181-attention-is-all-you-need)
    - **Level / Category / Cost or License:** Foundational Sequence Architecture / Peer-Reviewed Conference Paper (NIPS 2017) / Open Access (arXiv & NeurIPS Proceedings)
    - **Verified Content Check:** Introduces the Transformer, an encoder-decoder sequence transduction architecture built exclusively from multi-head self-attention and cross-attention plus position-wise feed-forward networks, removing recurrence and convolutions entirely. Enables substantially greater training parallelization and faster training times while achieving 28.4 BLEU on WMT 2014 English-to-German (arXiv abstract) and 41.1 / 41.8 BLEU on English-to-French (27.5 BLEU single 165M model reported on NeurIPS abstract).
    - **Verification Proof:** Extracted `arXiv:1706.03762` and `Advances in Neural Information Processing Systems 30 (NIPS 2017)`. Verbatim abstract excerpt: *"We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely. Experiments on two machine translation tasks show these models to be superior in quality while being more parallelizable and requiring significantly less time to train. Our model achieves 28.4 BLEU on the WMT 2014 English-to-German translation task..."*

12. **BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding**
    - **Title:** BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding
    - **Authors:** Jacob Devlin, Ming-Wei Chang, Kenton Lee, Kristina Toutanova
    - **Year & Venue/Journal:** 2019 (*Proceedings of NAACL-HLT 2019*, Vol. 1, pp. 4171–4186, Minneapolis, June 2019; Best Long Paper; DOI: `10.18653/v1/N19-1423`; `arXiv:1810.04805`)
    - **URL:** https://aclanthology.org/N19-1423 (arXiv HTML mirror verified at https://ar5iv.labs.arxiv.org/html/1810.04805)
    - **Level / Category / Cost or License:** Foundational Pretraining Paradigm / Peer-Reviewed Conference Paper (NAACL 2019 Best Long Paper) / Open Access (`ACL Anthology`)
    - **Verified Content Check:** Introduces Bidirectional Encoder Representations from Transformers (BERT), pre-training deep bidirectional representations across all Transformer layers by jointly conditioning on left and right context via Masked Language Modeling (MLM) and Next Sentence Prediction (NSP). Fine-tuning with a single extra output layer yields new state-of-the-art results across eleven NLP tasks, advancing GLUE to 80.5 (+7.7 points), MultiNLI accuracy to 86.7% (+4.6%), SQuAD v1.1 Test F1 to 93.2 (+1.5), and SQuAD v2.0 Test F1 to 83.1 (+5.1).
    - **Verification Proof:** Extracted ACL Anthology metadata `Anthology ID: N19-1423`, `DOI: 10.18653/v1/N19-1423`, `Award: Best Long Paper`, `Pages: 4171–4186`. Verbatim abstract excerpt: *"BERT is designed to pre-train deep bidirectional representations from unlabeled text by jointly conditioning on both left and right context in all layers... obtaining new state-of-the-art results on eleven natural language processing tasks, including pushing the GLUE score to 80.5 (7.7 point absolute improvement)..."*

13. **Language Models are Unsupervised Multitask Learners (GPT-2)**
    - **Title:** Language Models are Unsupervised Multitask Learners
    - **Authors:** Alec Radford, Jeffrey Wu, Rewon Child, David Luan, Dario Amodei, Ilya Sutskever
    - **Year & Venue/Journal:** 2019 (OpenAI Technical Report)
    - **URL:** https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf
    - **Level / Category / Cost or License:** Foundational Autoregressive Pretraining / Technical Report / Open Access PDF (`cdn.openai.com`)
    - **Verified Content Check:** Shows that autoregressive language models learn downstream NLP tasks—question answering, machine translation, reading comprehension, and summarization—without task-specific supervised fine-tuning when trained on a web corpus (WebText, millions of webpages). Demonstrates log-linear zero-shot performance scaling with capacity; the 1.5B-parameter GPT-2 model reaches 55 F1 on CoQA (matching or beating 3 of 4 supervised baselines without using 127,000+ training examples) and achieves state-of-the-art zero-shot perplexity/accuracy on 7 of 8 language modeling benchmarks while still underfitting WebText.
    - **Verification Proof:** Extracted OpenAI PDF header `Alec Radford * 1 Jeffrey Wu * 1 Rewon Child 1 David Luan 1 Dario Amodei ** 1 Ilya Sutskever ** 1` (`OpenAI, San Francisco`). Verbatim abstract excerpt: *"Our largest model, GPT-2, is a 1.5B parameter Transformer that achieves state of the art results on 7 out of 8 tested language modeling datasets in a zero-shot setting but still underfits WebText... reach 55 F1 on the CoQA dataset - matching or exceeding the performance of 3 out of 4 baseline systems without using the 127,000+ training examples."*

14. **Language Models are Few-Shot Learners (GPT-3)**
    - **Title:** Language Models are Few-Shot Learners
    - **Authors:** Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D. Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel Ziegler, Jeffrey Wu, Clemens Winter, Chris Hesse, Mark Chen, Eric Sigler, Mateusz Litwin, Scott Gray, Benjamin Chess, Jack Clark, Christopher Berner, Sam McCandlish, Alec Radford, Ilya Sutskever, Dario Amodei
    - **Year & Venue/Journal:** 2020 (*Advances in Neural Information Processing Systems 33 (NeurIPS 2020)*)
    - **URL:** https://proceedings.neurips.cc/paper/2020/hash/1457c0d6bfcb4967418bfb8ac142f64a-Abstract.html?ref=assemblyai.com
    - **Level / Category / Cost or License:** Foundational In-Context Learning / Peer-Reviewed Conference Paper (NeurIPS 2020) / Open Access (`NeurIPS Proceedings`)
    - **Verified Content Check:** Demonstrates that scaling autoregressive language modeling to GPT-3 (175 billion parameters, 10x larger than prior non-sparse LMs) unlocks strong task-agnostic zero-shot, one-shot, and few-shot in-context learning without gradient updates or fine-tuning. Evaluates across translation, question answering, and cloze benchmarks, while also cataloging datasets where few-shot learning struggles and methodological issues from large web pretraining corpora (such as data contamination).
    - **Verification Proof:** Extracted NeurIPS 2020 page `Advances in Neural Information Processing Systems 33 (NeurIPS 2020)`. Verbatim abstract excerpt: *"Specifically, we train GPT-3, an autoregressive language model with 175 billion parameters, 10x more than any previous non-sparse language model, and test its performance in the few-shot setting. For all tasks, GPT-3 is applied without any gradient updates or fine-tuning, with tasks and few-shot demonstrations specified purely via text interaction with the model."*

15. **Scaling Laws for Neural Language Models**
    - **Title:** Scaling Laws for Neural Language Models
    - **Authors:** Jared Kaplan, Tom Henighan, Tom B. Brown, Scott Gray, Alec Radford, Sam McCandlish, Benjamin Chess, Rewon Child, Jeffrey Wu, Dario Amodei
    - **Year & Venue/Journal:** 2020 (`arXiv:2001.08361v1`, 23 Jan 2020)
    - **URL:** https://arxiv.org/pdf/2001.08361
    - **Level / Category / Cost or License:** Foundational Empirical Scaling Theory / Preprint / Open Access PDF (arXiv)
    - **Verified Content Check:** Establishes empirical power-law relationships governing Transformer cross-entropy loss across model parameter count, dataset size, and training compute spanning more than seven orders of magnitude, while finding weak sensitivity to width/depth ratios across broad regimes. Derives equations for overfitting and training speed vs. model size, showing larger models are substantially more sample-efficient and concluding under fixed compute budgets (in their tested regime) that training very large models and stopping well before convergence is compute-efficient.
    - **Verification Proof:** Extracted `arXiv:2001.08361v1 [cs.LG] 23 Jan 2020` (`Johns Hopkins University, OpenAI`). Verbatim abstract excerpt: *"The loss scales as a power-law with model size, dataset size, and the amount of compute used for training, with some trends spanning more than seven orders of magnitude. Other architectural details such as network width or depth have minimal effects within a wide range."*

16. **Training Compute-Optimal Large Language Models (Chinchilla)**
    - **Title:** Training Compute-Optimal Large Language Models
    - **Authors:** Jordan Hoffmann, Sebastian Borgeaud, Arthur Mensch, Elena Buchatskaya, Trevor Cai, Eliza Rutherford, Diego de Las Casas, Lisa Anne Hendricks, Johannes Welbl, Aidan Clark, Tom Hennigan, Eric Noland, Katie Millican, George van den Driessche, Bogdan Damoc, Aurelia Guy, Simon Osindero, Karen Simonyan, Erich Elsen, Jack W. Rae, Oriol Vinyals, Laurent Sifre
    - **Year & Venue/Journal:** 2022 (`arXiv:2203.15556`; *NeurIPS 2022*)
    - **URL:** https://ar5iv.labs.arxiv.org/html/2203.15556
    - **Level / Category / Cost or License:** Foundational Scaling & Pretraining / Conference Paper & Preprint / Open Access HTML (`ar5iv` / arXiv)
    - **Verified Content Check:** Revises Kaplan et al.'s compute-allocation prescription by training over 400 language models from 70M to over 16B parameters on 5B to 500B tokens, finding that existing LLMs were significantly undertrained. Demonstrates that for compute-optimal training, model parameters and training tokens must scale equally (doubling parameters requires doubling tokens). Validates this with Chinchilla (70B parameters trained on 4x more data than 280B Gopher at identical training compute), outperforming Gopher (280B), GPT-3 (175B), Jurassic-1 (178B), and Megatron-Turing NLG (530B) and reaching 67.5% average accuracy on MMLU (>7% over Gopher) while lowering inference cost.
    - **Verification Proof:** Extracted `ar5iv.labs.arxiv.org/html/2203.15556`. Verbatim abstract excerpt: *"By training over 400 language models ranging from 70 million to over 16 billion parameters on 5 to 500 billion tokens, we find that for compute-optimal training, the model size and the number of training tokens should be scaled equally... Chinchilla reaches a state-of-the-art average accuracy of 67.5% on the MMLU benchmark, greater than a 7% improvement over Gopher."*

17. **RoFormer: Enhanced Transformer with Rotary Position Embedding (RoPE)**
    - **Title:** RoFormer: Enhanced Transformer with Rotary Position Embedding
    - **Authors:** Jianlin Su, Ahmed Murtadha, Yu Lu, Bo Wen, Shengfeng Pan, Yunfeng Liu
    - **Year & Venue/Journal:** 2021 (arXiv submitted 20 Apr 2021, v5 revised 8 Nov 2023; `arXiv:2104.09864`)
    - **URL:** https://arxiv.org/abs/2104.09864 (full PDF verified at https://arxiv.org/pdf/2104.09864 and HTML at https://arxiv.org/html/2104.09864v2)
    - **Level / Category / Cost or License:** Foundational Positional Encoding / Preprint / Open Access (arXiv)
    - **Verified Content Check:** Proposes Rotary Position Embedding (RoPE), encoding absolute token positions via a rotation matrix applied to query and key representations so inner-product self-attention naturally depends only on explicit relative token positions. Provides sequence-length flexibility, decaying inter-token dependency with increasing relative distance, and compatibility with linear self-attention; RoFormer outperforms alternative positional encodings on long-text classification and language modeling benchmarks.
    - **Verification Proof:** Extracted `arXiv:2104.09864` (`Submitted on 20 Apr 2021 (v1), last revised 8 Nov 2023 (v5)`, Zhuiyi Technology Co., Ltd.). Verbatim abstract excerpt: *"the proposed RoPE encodes the absolute position with a rotation matrix and meanwhile incorporates the explicit relative position dependency in self-attention formulation. Notably, RoPE enables valuable properties, including the flexibility of sequence length, decaying inter-token dependency with increasing relative distances, and the capability of equipping the linear self-attention with relative position encoding."*

18. **Switch Transformers: Scaling to Trillion Parameter Models with Simple and Efficient Sparsity**
    - **Title:** Switch Transformers: Scaling to Trillion Parameter Models with Simple and Efficient Sparsity
    - **Authors:** William Fedus, Barret Zoph, Noam Shazeer
    - **Year & Venue/Journal:** 2022 (*Journal of Machine Learning Research (JMLR)*, Vol. 23, Issue 120, pp. 1–39)
    - **URL:** https://jmlr.org/papers/v23/21-0998.html
    - **Level / Category / Cost or License:** Foundational Sparse MoE Architecture / Peer-Reviewed Journal Article / Open Access (`JMLR`)
    - **Verified Content Check:** Simplifies Mixture-of-Experts (MoE) routing by routing each token to a single expert (`k=1` Switch routing) while keeping FLOPs per token constant as total parameter count scales. Introduces stabilization techniques enabling large sparse models to train in lower-precision `bfloat16`, cuts communication and computation overhead, achieves up to 7x pre-training speedups over T5-Base/T5-Large at matched compute, improves multilingual mT5-Base across all 101 languages, and scales on C4 up to trillion-parameter models with a 4x speedup over T5-XXL.
    - **Verification Proof:** Extracted JMLR metadata `William Fedus, Barret Zoph, Noam Shazeer; 23(120):1−39, 2022`. Verbatim abstract excerpt: *"We design models based off T5-Base and T5-Large to obtain up to 7x increases in pre-training speed with the same computational resources. These improvements extend into multilingual settings where we measure gains over the mT5-Base version across all 101 languages. Finally, we advance the current scale of language models by pre-training up to trillion parameter models on the 'Colossal Clean Crawled Corpus', and achieve a 4x speedup over the T5-XXL model."*

19. **Mixtral of Experts**
    - **Title:** Mixtral of Experts
    - **Authors:** Albert Q. Jiang, Alexandre Sablayrolles, Antoine Roux, Arthur Mensch, Blanche Savary, Chris Bamford, Devendra Singh Chaplot, Diego de las Casas, Emma Bou Hanna, Florian Bressand, Gianna Lengyel, Guillaume Bour, Guillaume Lample, Lélio Renard Lavaud, Lucile Saulnier, Marie-Anne Lachaux, Pierre Stock, Sandeep Subramanian, Sophia Yang, Szymon Antoniak, Teven Le Scao, Théophile Gervet, Thibaut Lavril, Thomas Wang, Timothée Lacroix, William El Sayed
    - **Year & Venue/Journal:** 2024 (`arXiv:2401.04088`, published 8 Jan 2024)
    - **URL:** https://ar5iv.labs.arxiv.org/html/2401.04088 (official arXiv API metadata record verified at http://export.arxiv.org/api/query?id_list=2401.04088&max_results=1)
    - **Level / Category / Cost or License:** Frontier Open-Weights MoE / Technical Report & Preprint / Apache 2.0 License (models) & Open Access (`ar5iv`/arXiv)
    - **Verified Content Check:** Introduces Mixtral 8x7B, a Sparse Mixture-of-Experts (SMoE) decoder-only language model based on Mistral 7B with 8 feedforward expert blocks per layer where a router selects top-2 experts per token at each layer. Gives each token access to 47B total parameters while activating only 13B parameters during inference over a 32k context window, matching or outperforming Llama 2 70B and GPT-3.5 across benchmarks (especially math, code generation, and multilingual tasks), plus Mixtral 8x7B-Instruct surpassing GPT-3.5 Turbo, Claude-2.1, Gemini Pro, and Llama 2 70B-chat on human evaluations.
    - **Verification Proof:** Extracted `arXiv:2401.04088v1` (`2024-01-08T18:47:34Z`). Verbatim abstract excerpt: *"As a result, each token has access to 47B parameters, but only uses 13B active parameters during inference. Mixtral was trained with a context size of 32k tokens and it outperforms or matches Llama 2 70B and GPT-3.5 across all evaluated benchmarks... Both the base and instruct models are released under the Apache 2.0 license."*

20. **LLaMA: Open and Efficient Foundation Language Models**
    - **Title:** LLaMA: Open and Efficient Foundation Language Models
    - **Authors:** Hugo Touvron, Thibaut Lavril, Gautier Izacard, Xavier Martinet, Marie-Anne Lachaux, Timothée Lacroix, Baptiste Rozière, Naman Goyal, Eric Hambro, Faisal Azhar, Aurelien Rodriguez, Armand Joulin, Edouard Grave, Guillaume Lample (Meta AI)
    - **Year & Venue/Journal:** 2023 (`arXiv:2302.13971`; DOI: `10.48550/arXiv.2302.13971`; Meta AI publication 24 Feb 2023)
    - **URL:** https://ar5iv.labs.arxiv.org/html/2302.13971 (official Meta AI page verified at https://ai.meta.com/research/publications/llama-open-and-efficient-foundation-language-models and arXiv record at https://arxiv.org/abs/2302.13971)
    - **Level / Category / Cost or License:** Foundational Open-Weights LLM Family / Technical Preprint / CC BY 4.0 (arXiv record)
    - **Verified Content Check:** Introduces the LLaMA family of foundation models (7B to 65B parameters) trained on trillions of tokens sourced exclusively from publicly available datasets without proprietary corpora, optimizing for inference compute-efficiency beyond Chinchilla training-only budgets. Shows LLaMA-13B outperforms GPT-3 (175B) across most benchmarks while LLaMA-65B competes with Chinchilla-70B and PaLM-540B, catalyzing the open-weights LLM ecosystem.
    - **Verification Proof:** Extracted `arXiv:2302.13971` / `DOI: 10.48550/arXiv.2302.13971` and Meta AI `February 24, 2023`. Verbatim abstract excerpt: *"We train our models on trillions of tokens, and show that it is possible to train state-of-the-art models using publicly available datasets exclusively... In particular, LLaMA-13B outperforms GPT-3 (175B) on most benchmarks, and LLaMA-65B is competitive with the best models, Chinchilla-70B and PaLM-540B."*

21. **FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness**
    - **Title:** FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness
    - **Authors:** Tri Dao, Dan Fu, Stefano Ermon, Atri Rudra, Christopher Ré
    - **Year & Venue/Journal:** 2022 (*Advances in Neural Information Processing Systems 35 (NeurIPS 2022)*; DOI: `10.52202/068431-1189`; `arXiv:2205.14135`)
    - **URL:** https://arxiv.org/abs/2205.14135 (official NeurIPS record verified at https://proceedings.neurips.cc/paper_files/paper/2022/hash/67d57c32e20fd0a7a302cb81d36e40d5-Abstract-Conference.html)
    - **Level / Category / Cost or License:** Foundational Systems & Kernel Engineering / Peer-Reviewed Conference Paper (NeurIPS 2022) / Open Access (`NeurIPS` & arXiv)
    - **Verified Content Check:** Reformulates exact attention around GPU memory hierarchy IO complexity by tiling attention blocks between high-bandwidth memory (HBM) and fast on-chip SRAM without materializing the full quadratic attention matrix in HBM. Proves optimal IO complexity over a range of SRAM sizes and extends the algorithm to block-sparse attention. Delivers 15% end-to-end speedup on BERT-large (seq. 512) vs. MLPerf 1.1 record, 3x speedup on GPT-2 (seq. 1K), 2.4x on Long-Range Arena, and enables Transformers to beat chance on Path-X (16K, 61.4% accuracy) and Path-256 (64K, 63.1%).
    - **Verification Proof:** Extracted `Advances in Neural Information Processing Systems 35 (NeurIPS 2022)`, `DOI: 10.52202/068431-1189`, `arXiv:2205.14135`. Verbatim abstract excerpt: *"We propose FlashAttention, an IO-aware exact attention algorithm that uses tiling to reduce the number of memory reads/writes between GPU high bandwidth memory (HBM) and GPU on-chip SRAM... 15% end-to-end wall-clock speedup on BERT-large (seq. length 512) compared to the MLPerf 1.1 training speed record, 3x speedup on GPT-2 (seq. length 1K)..."*

22. **DeepSeek-V3 Technical Report**
    - **Title:** DeepSeek-V3 Technical Report
    - **Authors:** DeepSeek-AI
    - **Year & Venue/Journal:** 2024 (arXiv submitted 27 Dec 2024, v2 revised 18 Feb 2025; `arXiv:2412.19437`; DOI: `10.48550/arXiv.2412.19437`)
    - **URL:** https://arxiv.org/pdf/2412.19437 (arXiv abstract page verified at https://arxiv.org/abs/2412.19437)
    - **Level / Category / Cost or License:** Frontier Large-Scale MoE Architecture / Technical Report / Open Access PDF (arXiv)
    - **Verified Content Check:** Presents DeepSeek-V3, a 671B-total-parameter Mixture-of-Experts language model activating 37B parameters per token, combining Multi-head Latent Attention (MLA) for KV-cache compression and DeepSeekMoE with an auxiliary-loss-free load-balancing strategy plus a Multi-Token Prediction (MTP) training objective and FP8 mixed-precision training. Pre-trained on 14.8 trillion tokens followed by SFT and RL in just 2.788M H800 GPU hours with zero irrecoverable loss spikes or rollbacks, matching leading closed-source models (e.g., 75.9% MMLU-Pro, 90.2% MATH-500, 39.2% AIME 2024, 42.0% SWE-bench Verified).
    - **Verification Proof:** Extracted `arXiv:2412.19437v2 [cs.CL] 18 Feb 2025` and `DOI: 10.48550/arXiv.2412.19437`. Verbatim abstract excerpt: *"We present DeepSeek-V3, a strong Mixture-of-Experts (MoE) language model with 671B total parameters with 37B activated for each token... We pre-train DeepSeek-V3 on 14.8 trillion diverse and high-quality tokens... DeepSeek-V3 requires only 2.788M H800 GPU hours for its full training."*

---

## Section 3: Post-Training, Alignment, Fine-Tuning & Reasoning (10 Papers)

23. **Training language models to follow instructions with human feedback (InstructGPT)**
    - **Title:** Training language models to follow instructions with human feedback
    - **Authors:** Long Ouyang, Jeffrey Wu, Xu Jiang, Diogo Almeida, Carroll L. Wainwright, Pamela Mishkin, Chong Zhang, Sandhini Agarwal, Katarina Slama, Alex Ray, John Schulman, Jacob Hilton, Fraser Kelton, Luke Miller, Maddie Simens, Amanda Askell, Peter Welinder, Paul F. Christiano, Jan Leike, Ryan Lowe (OpenAI)
    - **Year & Venue/Journal:** 2022 (*Advances in Neural Information Processing Systems 35 (NeurIPS 2022)*; DOI: `10.52202/068431-2011`; `arXiv:2203.02155`)
    - **URL:** https://proceedings.neurips.cc/paper/2022/hash/b1efde53be364a73914f58805a001731-Abstract-Conference.html (full HTML paper verified at https://ar5iv.labs.arxiv.org/html/2203.02155)
    - **Level / Category / Cost or License:** Foundational Alignment & RLHF / Peer-Reviewed Conference Paper (NeurIPS 2022) / Open Access (`NeurIPS` & `ar5iv`)
    - **Verified Content Check:** Formalizes the three-stage RLHF alignment pipeline (supervised fine-tuning on labeler demonstrations, pairwise human comparison reward modeling, and PPO reinforcement learning against the reward model) on GPT-3 using labeler and API prompts to produce InstructGPT. Demonstrates that human evaluators prefer outputs from the 1.3B InstructGPT model over the 175B GPT-3 base model (100x parameter gap), alongside higher truthfulness and lower toxicity with minimal regression on standard NLP datasets.
    - **Verification Proof:** Extracted `Advances in Neural Information Processing Systems 35 (NeurIPS 2022)`, `DOI: 10.52202/068431-2011`, `arXiv:2203.02155`. Verbatim abstract excerpt: *"In human evaluations on our prompt distribution, outputs from the 1.3B parameter InstructGPT model are preferred to outputs from the 175B GPT-3, despite having 100x fewer parameters. Moreover, InstructGPT models show improvements in truthfulness and reductions in toxic output generation..."*

24. **Constitutional AI: Harmlessness from AI Feedback**
    - **Title:** Constitutional AI: Harmlessness from AI Feedback
    - **Authors:** Yuntao Bai, Saurav Kadavath, Sandipan Kundu, Amanda Askell, Jackson Kernion, Andy Jones, Anna Chen, Anna Goldie, Azalia Mirhoseini, Cameron McKinnon, Carol Chen, Catherine Olsson, Christopher Olah, Danny Hernandez, Dawn Drain, Deep Ganguli, Dustin Li, Eli Tran-Johnson, Ethan Perez, Jamie Kerr, Jared Mueller, Jeffrey Ladish, Joshua Landau, Kamal Ndousse, Kamile Lukosuite, Liane Lovitt, Michael Sellitto, Nelson Elhage, Nicholas Schiefer, Noemi Mercado, Nova DasSarma, Robert Lasenby, Robin Larson, Sam Ringer, Scott Johnston, Shauna Kravec, Sheer El Showk, Stanislav Fort, Tamera Lanham, Timothy Telleen-Lawton, Tom Conerly, Tom Henighan, Tristan Hume, Samuel R. Bowman, Zac Hatfield-Dodds, Ben Mann, Dario Amodei, Nicholas Joseph, Sam McCandlish, Tom Brown, Jared Kaplan (Anthropic)
    - **Year & Venue/Journal:** 2022 (`arXiv:2212.08073v1`, 15 Dec 2022)
    - **URL:** https://arxiv.org/pdf/2212.08073.pdf (HTML version verified at https://ar5iv.labs.arxiv.org/html/2212.08073)
    - **Level / Category / Cost or License:** Foundational AI Safety & RLAIF / Preprint / Open Access PDF (arXiv)
    - **Verified Content Check:** Introduces Constitutional AI (CAI) to train harmless yet non-evasive AI assistants without human harmfulness labels, guiding supervision solely via a short written set of constitutional principles (16 principles). Comprises a supervised phase (self-critique and iterative revision on red-teaming prompts followed by SFT, producing SL-CAI) and an RL phase (AI-generated pairwise harmlessness preferences using optional chain-of-thought reasoning to train a hybrid preference model for RL from AI Feedback / RLAIF, producing RL-CAI).
    - **Verification Proof:** Extracted `arXiv:2212.08073v1 [cs.CL] 15 Dec 2022` (`Anthropic`). Verbatim abstract excerpt: *"The only human oversight is provided through a list of rules or principles, and so we refer to the method as 'Constitutional AI'... We then train with RL using the preference model as the reward signal, i.e. we use 'RL from AI Feedback' (RLAIF). As a result we are able to train a harmless but non-evasive AI assistant that engages with harmful queries by explaining its objections to them."*

25. **LoRA: Low-Rank Adaptation of Large Language Models**
    - **Title:** LoRA: Low-Rank Adaptation of Large Language Models
    - **Authors:** Edward J. Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, Weizhu Chen
    - **Year & Venue/Journal:** 2022 (ICLR 2022 Poster; arXiv submitted 17 Jun 2021, v2 revised 16 Oct 2021; `arXiv:2106.09685`)
    - **URL:** https://arxiv.org/abs/2106.09685
    - **Level / Category / Cost or License:** Foundational Parameter-Efficient Fine-Tuning (PEFT) / Peer-Reviewed Conference Paper (ICLR 2022) / Open Access (arXiv)
    - **Verified Content Check:** Addresses the prohibitive memory and deployment cost of full fine-tuning on massive models by freezing pretrained model weights and injecting trainable low-rank decomposition matrices (`W + BA`) into Transformer layers. On GPT-3 175B fine-tuned with Adam, LoRA reduces trainable parameter count by 10,000x and GPU memory requirements by 3x while matching or exceeding full fine-tuning quality on RoBERTa, DeBERTa, GPT-2, and GPT-3—with higher training throughput and zero additional inference latency because adapter weights merge linearly.
    - **Verification Proof:** Extracted `arXiv:2106.09685` (`Submitted on 17 Jun 2021 (v1), last revised 16 Oct 2021 (v2)`) plus ICLR 2022 Poster status verified via OpenReview `tavily_search` record (`openreview.net/forum?id=nZeVKeeFYf9`). Verbatim abstract excerpt: *"We propose Low-Rank Adaptation, or LoRA, which freezes the pre-trained model weights and injects trainable rank decomposition matrices into each layer of the Transformer architecture... Compared to GPT-3 175B fine-tuned with Adam, LoRA can reduce the number of trainable parameters by 10,000 times and the GPU memory requirement by 3 times."*

26. **QLoRA: Efficient Finetuning of Quantized LLMs**
    - **Title:** QLoRA: Efficient Finetuning of Quantized LLMs
    - **Authors:** Tim Dettmers, Artidoro Pagnoni, Ari Holtzman, Luke Zettlemoyer (University of Washington)
    - **Year & Venue/Journal:** 2023 (`arXiv:2305.14314`; *NeurIPS 2023*)
    - **URL:** https://ar5iv.labs.arxiv.org/html/2305.14314
    - **Level / Category / Cost or License:** Foundational Quantized Fine-Tuning / Conference Paper & Preprint / Open Access HTML (`ar5iv` / arXiv)
    - **Verified Content Check:** Enables fine-tuning a 65B-parameter language model on a single 48GB GPU without sacrificing full 16-bit fine-tuning performance by backpropagating gradients through frozen 4-bit quantized pretrained weights into LoRA adapters. Introduces (a) 4-bit NormalFloat (`NF4`), information-theoretically optimal for normally distributed weights, (b) Double Quantization (quantizing quantization constants), and (c) Paged Optimizers for gradient checkpoint memory spikes. Trains Guanaco models across 1,000+ experiments, reaching 99.3% of ChatGPT performance on the Vicuna benchmark in 24 hours on one GPU.
    - **Verification Proof:** Extracted `ar5iv.labs.arxiv.org/html/2305.14314` (`University of Washington`). Verbatim abstract excerpt: *"We present QLoRA, an efficient finetuning approach that reduces memory usage enough to finetune a 65B parameter model on a single 48GB GPU while preserving full 16-bit finetuning task performance... reaching 99.3% of the performance level of ChatGPT while only requiring 24 hours of finetuning on a single GPU."*

27. **Direct Preference Optimization (DPO)**
    - **Title:** Direct Preference Optimization: Your Language Model is Secretly a Reward Model
    - **Authors:** Rafael Rafailov, Archit Sharma, Eric Mitchell, Stefano Ermon, Christopher D. Manning, Chelsea Finn (Stanford University, CZ Biohub)
    - **Year & Venue/Journal:** 2023 (NeurIPS 2023; arXiv submitted 29 May 2023, v3 revised 29 Jul 2024; `arXiv:2305.18290`)
    - **URL:** https://arxiv.org/abs/2305.18290 (full HTML verified at https://ar5iv.labs.arxiv.org/html/2305.18290 and PDF at https://arxiv.org/pdf/2305.18290.pdf)
    - **Level / Category / Cost or License:** Foundational Preference Alignment / Conference Paper & Preprint / Open Access (arXiv)
    - **Verified Content Check:** Eliminates separate reward-model fitting and online RL sampling (e.g., PPO) from RLHF via a closed-form mapping between reward functions and optimal KL-constrained policies. Parameterizes the implicit reward directly via the log-ratio of the policy and reference model, reducing RLHF preference alignment to a simple binary cross-entropy classification loss on chosen/rejected pairs. Exceeds PPO-based RLHF on sentiment control and matches or surpasses PPO in summarization and single-turn dialogue with far higher training stability and simplicity.
    - **Verification Proof:** Extracted `arXiv:2305.18290` (`Submitted on 29 May 2023 (v1), last revised 29 Jul 2024 (v3)`). Verbatim abstract excerpt: *"we introduce a new parameterization of the reward model in RLHF that enables extraction of the corresponding optimal policy in closed form, allowing us to solve the standard RLHF problem with only a simple classification loss. The resulting algorithm, which we call Direct Preference Optimization (DPO), is stable, performant, and computationally lightweight..."*

28. **Chain-of-Thought Prompting Elicits Reasoning in Large Language Models**
    - **Title:** Chain-of-Thought Prompting Elicits Reasoning in Large Language Models
    - **Authors:** Jason Wei, Xuezhi Wang, Dale Schuurmans, Maarten Bosma, Brian Ichter, Fei Xia, Ed H. Chi, Quoc V. Le, Denny Zhou (Google Research, Brain Team)
    - **Year & Venue/Journal:** 2022 (*36th Conference on Neural Information Processing Systems (NeurIPS 2022)*; `arXiv:2201.11903`)
    - **URL:** https://arxiv.org/pdf/2201.11903
    - **Level / Category / Cost or License:** Foundational LLM Reasoning / Peer-Reviewed Conference Paper (NeurIPS 2022) / Open Access PDF (arXiv)
    - **Verified Content Check:** Demonstrates that generating intermediate natural-language reasoning steps—a "chain of thought"—via just a few few-shot exemplars unlocks multi-step arithmetic, commonsense, and symbolic reasoning as an emergent capability in sufficiently large language models without weight updates. Evaluates across three large language model families and shows prompting PaLM 540B with eight chain-of-thought exemplars achieves state-of-the-art accuracy on GSM8K math word problems, surpassing fine-tuned GPT-3 paired with a verifier.
    - **Verification Proof:** Extracted `36th Conference on Neural Information Processing Systems` (`Google Research, Brain Team`, `arXiv:2201.11903`). Verbatim abstract excerpt: *"we show how such reasoning abilities emerge naturally in sufficiently large language models via a simple method called chain-of-thought prompting, where a few chain of thought demonstrations are provided as exemplars in prompting... prompting a PaLM 540B with just eight chain-of-thought exemplars achieves state-of-the-art accuracy on the GSM8K benchmark of math word problems, surpassing even finetuned GPT-3 with a verifier."*

29. **Self-Consistency Improves Chain of Thought Reasoning in Language Models**
    - **Title:** Self-Consistency Improves Chain of Thought Reasoning in Language Models
    - **Authors:** Xuezhi Wang, Jason Wei, Dale Schuurmans, Quoc Le, Ed H. Chi, Sharan Narang, Aakanksha Chowdhery, Denny Zhou (Google Research, Brain Team)
    - **Year & Venue/Journal:** 2023 (ICLR 2023; arXiv submitted 21 Mar 2022, v4 revised 7 Mar 2023; `arXiv:2203.11171`)
    - **URL:** https://arxiv.org/abs/2203.11171 (conference PDF verified at https://arxiv.org/pdf/2203.11171)
    - **Level / Category / Cost or License:** Foundational Test-Time Decoding & Reasoning / Peer-Reviewed Conference Paper (ICLR 2023) / `CC BY 4.0`
    - **Verified Content Check:** Replaces greedy decoding in chain-of-thought prompting with self-consistency: sampling a diverse set of reasoning paths from the decoder and marginalizing across paths to select the most consistent final answer. Exploits the intuition that complex problems admit multiple valid reasoning trajectories converging on a single right answer, yielding large gains over greedy CoT across arithmetic and commonsense reasoning benchmarks: GSM8K (`+17.9%`), SVAMP (`+11.0%`), AQuA (`+12.2%`), StrategyQA (`+6.4%`), and ARC-challenge (`+3.9%`).
    - **Verification Proof:** Extracted `Published as a conference paper at ICLR 2023`, `arXiv:2203.11171`, license `CC BY 4.0`. Verbatim abstract excerpt: *"Our extensive empirical evaluation shows that self-consistency boosts the performance of chain-of-thought prompting with a striking margin on a range of popular arithmetic and commonsense reasoning benchmarks, including GSM8K (+17.9%), SVAMP (+11.0%), AQuA (+12.2%), StrategyQA (+6.4%) and ARC-challenge (+3.9%)."*

30. **Tree of Thoughts: Deliberate Problem Solving with Large Language Models**
    - **Title:** Tree of Thoughts: Deliberate Problem Solving with Large Language Models
    - **Authors:** Shunyu Yao, Dian Yu, Jeffrey Zhao, Izhak Shafran, Tom Griffiths, Yuan Cao, Karthik Narasimhan
    - **Year & Venue/Journal:** 2023 (*NeurIPS 2023* Oral Poster; `arXiv:2305.10601`)
    - **URL:** https://neurips.cc/virtual/2023/poster/72797
    - **Level / Category / Cost or License:** Deliberate Inference & Search Reasoning / Peer-Reviewed Conference Paper (NeurIPS 2023 Oral) / Open Access (`NeurIPS`)
    - **Verified Content Check:** Generalizes Chain-of-Thought beyond left-to-right token-level decoding by formulating inference as search over a tree of coherent intermediate text units ("thoughts"). Enables deliberate problem solving with multiple candidate branches, self-evaluation heuristics, lookahead, and backtracking (via BFS/DFS). Evaluates on Game of 24, Creative Writing, and Mini Crosswords; on Game of 24, GPT-4 success jumps from 4% with Chain-of-Thought prompting to 74% with Tree of Thoughts.
    - **Verification Proof:** Extracted `NeurIPS 2023 Oral Poster` (`neurips.cc/virtual/2023/poster/72797`). Verbatim abstract excerpt: *"Tree of Thoughts (ToT), which generalizes over the popular Chain of Thought approach to prompting language models, and enables exploration over coherent units of text (thoughts) that serve as intermediate steps toward problem solving... in Game of 24, while GPT-4 with chain-of-thought prompting only solved 4% of tasks, our method achieved a success rate of 74%."*

31. **Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters**
    - **Title:** Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters
    - **Authors:** Charlie Snell, Jaehoon Lee, Kelvin Xu, Aviral Kumar (UC Berkeley, Google DeepMind)
    - **Year & Venue/Journal:** 2024 (`arXiv:2408.03314`, dated 7 Aug 2024; DOI: `10.48550/arXiv.2408.03314`)
    - **URL:** https://arxiv.org/pdf/2408.03314 (HTML verified at https://ar5iv.labs.arxiv.org/html/2408.03314 and abstract metadata at https://arxiv.org/abs/2408.03314v1)
    - **Level / Category / Cost or License:** Frontier Inference-Time Scaling / Preprint / `CC BY 4.0` (arXiv)
    - **Verified Content Check:** Studies optimal allocation of test-time inference compute across two mechanisms: (1) tree/beam search against dense process-based verifier reward models (PRMs), and (2) adaptive sequential revision updating the model's response distribution conditioned on the prompt at test time. Demonstrates that method effectiveness depends strongly on prompt difficulty, motivating a difficulty-adaptive "compute-optimal" test-time strategy that beats best-of-N baselines by over 4x in efficiency and allows a smaller base model using test-time compute to outperform a 14x larger model in FLOPs-matched evaluation.
    - **Verification Proof:** Extracted `arXiv:2408.03314`, `DOI: 10.48550/arXiv.2408.03314`, `2024-8-7`, `CC BY 4.0`. Verbatim abstract excerpt: *"Using this compute-optimal strategy, we can improve the efficiency of test-time compute scaling by more than 4× compared to a best-of-N baseline. Additionally, in a FLOPs-matched evaluation, we find that on problems where a smaller base model attains somewhat non-trivial success rates, test-time compute can be used to outperform a 14× larger model."*

32. **DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning**
    - **Title:** DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning (arXiv preprint) / DeepSeek-R1 incentivizes reasoning in LLMs through reinforcement learning (*Nature* peer-reviewed article)
    - **Authors:** Daya Guo, Dejian Yang, Haowei Zhang, Junxiao Song, Peiyi Wang, Qihao Zhu, Runxin Xu, Ruoyu Zhang, Shirong Ma, Xiao Bi, Xiaokang Zhang, Xingkai Yu, Yu Wu, Z. F. Wu, Zhibin Gou, Zhihong Shao, Zhuoshu Li, Ziyi Gao, Aixin Liu, Bing Xue, et al. (DeepSeek-AI)
    - **Year & Venue/Journal:** 2025 (*Nature*, Vol. 645, Issue 8081, pp. 633–638, published 17 September 2025; DOI: `10.1038/s41586-025-09422-z`; PMID: `40962978`; PMCID: `PMC12443585`; arXiv submitted 22 Jan 2025, v2 revised 4 Jan 2026: `arXiv:2501.12948`)
    - **URL:** https://www.nature.com/articles/s41586-025-09422-z (Open Access Nature article; also verified via PubMed at https://pubmed.ncbi.nlm.nih.gov/40962978 and arXiv preprint at https://arxiv.org/abs/2501.12948)
    - **Level / Category / Cost or License:** Frontier RL Reasoning / Peer-Reviewed Journal Article (*Nature*) & Preprint / Open Access
    - **Verified Content Check:** Demonstrates that LLM reasoning capabilities can be incentivized via pure reinforcement learning (Group Relative Policy Optimization, GRPO, on DeepSeek-V3 Base with outcome-only correctness rewards, `DeepSeek-R1-Zero`) without human-labeled reasoning trajectories, inducing emergent self-reflection, verification, and dynamic strategy adaptation. Introduces `DeepSeek-R1` using a multistage pipeline combining cold-start data, RL, rejection sampling, and SFT to achieve superior performance on verifiable math, coding, and STEM tasks while distilling emergent reasoning patterns into smaller dense models.
    - **Verification Proof:** Extracted Nature Open Access header `Published: 17 September 2025`, PubMed citation `Nature · 2025-09-17 · 645(8081):633-638 · DOI: 10.1038/s41586-025-09422-z · PMID: 40962978 · PMCID: PMC12443585`, and `arXiv:2501.12948`. Verbatim abstract excerpt: *"Here we show that the reasoning abilities of LLMs can be incentivized through pure reinforcement learning (RL), obviating the need for human-labelled reasoning trajectories. The proposed RL framework facilitates the emergent development of advanced reasoning patterns, such as self-reflection, verification and dynamic strategy adaptation."*
