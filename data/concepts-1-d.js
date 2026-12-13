(globalThis.AI = globalThis.AI || {}); AI.concepts = AI.concepts || [];
AI.concepts.push(
{
  id: "convolution", confidence: "medium", name: "Convolution", group: "Vision & Media", level: 2, era: "winter2", year: 1980, viz: "convolution",
  eli5: "Slide a tiny pattern-detector across a picture, checking every spot to see how well it matches, and note where it lights up.",
  analogy: "Running a small magnifying stencil over a page looking for one particular shape, like a vertical line. Everywhere the stencil matches, you mark a bright dot on a new 'match map'.",
  explain: [
    "A convolution takes a small grid of numbers called a filter or kernel (say 3 by 3) and slides it over an image. At each position it multiplies the filter's numbers by the pixels beneath it and adds the results. The output at that spot says how strongly the local patch resembles the pattern the filter encodes.",
    "Some hand-made filters are classic: one detects vertical edges, another blurs, another sharpens. In a convolutional network the filter numbers are not hand-designed but learned, so the network invents the detectors it needs.",
    "Two properties make this efficient. Weight sharing: the same filter is reused at every location, so a cat's ear is detected anywhere with one set of weights. Locality: each output only looks at a small neighborhood. Together they cut the parameters hugely compared with connecting every pixel to every neuron, and they build in the sensible assumption that patterns look the same wherever they appear.",
    "Stacking many filters gives a feature map for each; later layers filter those maps to find larger patterns. The same idea works in one dimension for audio and text, and in 3D for video."
  ],
  steps: ["Place the small filter on the top-left of the image.", "Multiply overlapping numbers and add them to get one output value.", "Slide the filter one step and repeat across the whole image.", "The grid of outputs is a feature map showing where the pattern appears."],
  whyItMatters: "Convolutions let networks see efficiently, and are the core of the modern computer vision breakthrough.",
  limits: "Filters see only local context at first, and plain convolutions are not naturally robust to rotation or scale.",
  misconceptions: ["Myth: The network is told what to look for. Reality: the filters are learned from data."],
  related: ["cnn", "neural-network", "deep-learning", "vision-transformers"],
  people: ["yann-lecun", "kunihiko-fukushima", "david-hubel", "torsten-wiesel"],
  sources: [{ t: "Convolution", u: "https://en.wikipedia.org/wiki/Convolution", k: "wiki", unverified: true }, { t: "Kernel (image processing)", u: "https://en.wikipedia.org/wiki/Kernel_(image_processing)", k: "wiki", unverified: true }, { t: "Stanford CS231n: Convolutional Networks", u: "https://cs231n.github.io/convolutional-networks/", k: "course", unverified: true }],
  learnMore: [{ t: "Distill: Feature Visualization", u: "https://distill.pub/2017/feature-visualization/", k: "article", unverified: true }, { t: "3Blue1Brown: But what is a convolution?", u: "https://www.3blue1brown.com/topics/convolutions", k: "video", unverified: true }]
},
{
  id: "cnn", checked: "2026-12", name: "Convolutional Neural Networks", group: "Vision & Media", level: 2, era: "winter2", year: 1989,
  eli5: "A neural network designed for pictures: it scans for small patterns like edges, then builds them into shapes and finally whole objects.",
  analogy: "Like recognizing a face by first noticing lines, then eyes and noses made of those lines, then the face made of those parts. Each layer builds on the one before.",
  explain: [
    "A convolutional neural network (CNN) stacks convolution layers, which detect local patterns, with pooling layers, which shrink the maps by keeping the strongest responses so the network cares less about exact position, and finishes with ordinary layers that decide the final label.",
    "The ideas draw on Hubel and Wiesel's studies of the cat visual cortex and Kunihiko Fukushima's Neocognitron (1980). Yann LeCun and colleagues turned them into trainable networks with backpropagation in the late 1980s; LeNet-5 read handwritten digits and was used to process bank checks in the 1990s.",
    "CNNs exploded in 2012 when AlexNet, by Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton, won the ImageNet challenge by a wide margin using GPUs. Deeper successors, such as VGG, GoogLeNet and ResNet (with skip connections that let very deep nets train), pushed accuracy past 2015-era human-reported rates on that benchmark.",
    "Inside, early layers respond to edges and colors, middle layers to textures and parts, and deeper ones to object-like patterns. CNNs are used in photo tagging, medical imaging, self-driving perception and more. Since 2020 vision transformers have challenged them, though CNNs remain widely used."
  ],
  steps: ["Convolution layers detect small patterns in the image.", "Pooling shrinks the maps, keeping the strongest signals.", "More convolution layers combine patterns into bigger ones.", "Final layers turn the features into class probabilities."],
  whyItMatters: "CNNs triggered the deep learning revolution in vision and made reliable image recognition practical.",
  limits: "They need lots of labeled images, can be fooled by tiny adversarial changes, and may rely on texture or background shortcuts.",
  misconceptions: ["Myth: CNNs see like humans. Reality: they often lean on textures and statistical cues humans ignore."],
  related: ["convolution", "deep-learning", "gpu-computing", "big-data-datasets", "transfer-learning"],
  people: ["yann-lecun", "alex-krizhevsky", "ilya-sutskever", "geoffrey-hinton", "kaiming-he"],
  sources: [{ t: "Gradient-based learning applied to document recognition (LeCun et al., 1998)", u: "https://doi.org/10.1109/5.726791", k: "paper" }, { t: "Convolutional neural network", u: "https://en.wikipedia.org/wiki/Convolutional_neural_network", k: "wiki" }, { t: "AlexNet", u: "https://en.wikipedia.org/wiki/AlexNet", k: "wiki" }],
  learnMore: [{ t: "Stanford CS231n", u: "https://cs231n.github.io/", k: "course" }, { t: "Distill: Building Blocks of Interpretability", u: "https://distill.pub/2018/building-blocks/", k: "article" }, { t: "ImageNet", u: "https://www.image-net.org/", k: "data" }]
},
{
  id: "recurrent-networks", checked: "2026-12", name: "Recurrent Neural Networks", group: "Language", level: 2, era: "expert", year: 1986,
  eli5: "A network with a short-term memory: as it reads a sequence one item at a time, it keeps a running summary of what came before.",
  analogy: "Reading a sentence word by word while keeping a mental note of the story so far. Each new word updates the note, and the note shapes how you read the next word.",
  explain: [
    "Ordinary networks look at a fixed-size input all at once. Sequences like sentences, music or sensor streams vary in length, and order matters. A recurrent neural network (RNN) handles this by looping: at each step it takes the new input and its own previous hidden state, and produces a new hidden state and optionally an output.",
    "The hidden state is the memory. The same weights are used at every step, like a single worker reading a long scroll. Early versions by Jeffrey Elman (1990) and others were trained with backpropagation through time: unroll the loop across the steps and pass error signals back.",
    "The trouble is that error signals shrink (vanish) or blow up as they travel back over many steps, so plain RNNs struggle with long-range dependencies. This motivated LSTM and GRU units, which add gates to control what is remembered.",
    "RNNs drove speech recognition, handwriting recognition and early neural machine translation in the 2010s, including encoder-decoder models. They process tokens one at a time, which is slow to train, and transformers have largely replaced them for language, though new recurrent-style designs are being revisited."
  ],
  steps: ["Read the first item and update the hidden state.", "Read the next item together with the previous hidden state.", "Update the hidden state again; optionally emit an output.", "Repeat to the end, then train by passing errors back through time."],
  whyItMatters: "They gave neural networks a way to handle order and context, opening up speech, translation and text generation.",
  limits: "Hard to train over long spans, inherently sequential (slow), and memory fades.",
  misconceptions: ["Myth: RNNs remember everything they read. Reality: the hidden state is a compressed, lossy summary."],
  related: ["lstm", "sequence-to-sequence", "backpropagation", "language-model"],
  people: ["jeffrey-elman", "sepp-hochreiter", "jurgen-schmidhuber", "yoshua-bengio"],
  sources: [{ t: "Finding structure in time (Elman, 1990)", u: "https://doi.org/10.1207/s15516709cog1402_1", k: "paper" }, { t: "Recurrent neural network", u: "https://en.wikipedia.org/wiki/Recurrent_neural_network", k: "wiki" }],
  learnMore: [{ t: "Karpathy: The Unreasonable Effectiveness of RNNs", u: "https://karpathy.github.io/2015/05/21/rnn-effectiveness/", k: "article" }, { t: "Distill: Attention and Augmented RNNs", u: "https://distill.pub/2016/augmented-rnns/", k: "article" }]
},
{
  id: "lstm", checked: "2026-12", name: "LSTM", group: "Language", level: 3, era: "winter2", year: 1997,
  eli5: "A memory cell for neural networks with little doors (gates) that decide what to write, what to forget and what to share, so important information can last a long time.",
  analogy: "A notebook with a bouncer at three doors: one decides what gets written in, one decides what gets erased, and one decides what is read out. Important notes can stay for ages.",
  explain: [
    "Sepp Hochreiter analyzed the vanishing-gradient problem in his 1991 thesis, and with Jurgen Schmidhuber he published the Long Short-Term Memory (LSTM) in 1997. The core trick is a cell state that runs along the sequence like a conveyor belt, with only small, controlled changes.",
    "Three gates, each a small neural layer producing numbers between 0 and 1, control the belt. The forget gate decides how much old memory to keep. The input gate decides how much new information to write. The output gate decides how much of the memory to reveal at this step. Because the belt is mostly passed along unchanged, gradients flow back over long spans without shriveling.",
    "A later simplification, the gated recurrent unit (GRU, 2014), uses fewer gates. LSTMs were the engine of 2010s sequence AI: Google's speech recognition and translation systems, handwriting reading, and early captioning used them.",
    "Transformers took over most language tasks after 2017 because they are easier to parallelize and handle long context directly. LSTMs remain useful for compact, streaming applications."
  ],
  steps: ["Forget gate: decide which parts of the memory to erase.", "Input gate: decide what new information to store.", "Update the cell state with those changes.", "Output gate: decide what to pass on as this step's output."],
  whyItMatters: "LSTMs solved the long-memory problem well enough to power the first big neural wins in speech and translation.",
  limits: "Still sequential and slow to train at scale; limited effective memory compared with attention.",
  misconceptions: ["Myth: LSTMs have unlimited memory. Reality: they hold longer than plain RNNs, but still lose details over very long inputs."],
  related: ["recurrent-networks", "sequence-to-sequence", "attention-mechanism", "transformer"],
  people: ["sepp-hochreiter", "jurgen-schmidhuber", "felix-gers"],
  sources: [{ t: "Long Short-Term Memory (Hochreiter & Schmidhuber, 1997)", u: "https://doi.org/10.1162/neco.1997.9.8.1735", k: "paper" }, { t: "Long short-term memory", u: "https://en.wikipedia.org/wiki/Long_short-term_memory", k: "wiki" }],
  learnMore: [{ t: "Colah: Understanding LSTM Networks", u: "https://colah.github.io/posts/2015-08-Understanding-LSTMs/", k: "article" }, { t: "Deep Learning Book, Ch.10", u: "https://www.deeplearningbook.org/", k: "book" }]
},
{
  id: "deep-learning", checked: "2026-12", name: "Deep Learning", group: "Neural Nets", level: 1, era: "deep", year: 2012,
  eli5: "Deep learning means training neural networks with many layers so they learn their own useful features from raw data like pixels, sound or words.",
  analogy: "A student who does not get a checklist of what matters but learns from thousands of examples, building up from simple ideas to subtle ones layer by layer.",
  explain: [
    "'Deep' refers to many layers between input and output. Each layer re-describes the data in a slightly more abstract way, so a network learns edges, then parts, then objects, with no human writing the feature recipe. This is called representation learning.",
    "The ideas existed for decades: backpropagation (1986), convolutional nets (1989), LSTMs (1997). Around 2006, Geoffrey Hinton and colleagues showed deep nets could be trained effectively, and in 2012 AlexNet won the ImageNet contest by a large margin. Three ingredients had converged: big labeled datasets, GPU computing, and better training tricks like ReLU, dropout and good initialization.",
    "Rapid success followed in speech recognition, translation, game play (AlphaGo), protein structure prediction (AlphaFold) and then language and image generation with transformers and diffusion models. Geoffrey Hinton, Yoshua Bengio and Yann LeCun shared the 2018 Turing Award for this work.",
    "Deep learning works best with abundant data and compute. It is criticized for data hunger, opacity, brittleness and energy use, and researchers debate whether scaling it alone will reach general intelligence."
  ],
  steps: ["Collect lots of data and choose a multi-layer network.", "Train with backpropagation and gradient descent on GPUs.", "Early layers learn simple features, later ones complex ones.", "Evaluate on unseen data and deploy."],
  whyItMatters: "It is the engine of nearly all current headline AI, from phone cameras to chatbots.",
  limits: "Data and energy hungry, hard to interpret, can fail unpredictably and reflect biases in data.",
  misconceptions: ["Myth: Deep learning is brand new. Reality: it grew from ideas dating to the 1940s-80s that finally got enough data and compute."],
  related: ["neural-network", "backpropagation", "gpu-computing", "big-data-datasets", "cnn"],
  people: ["geoffrey-hinton", "yann-lecun", "yoshua-bengio", "andrew-ng", "jurgen-schmidhuber"],
  sources: [{ t: "Deep learning (LeCun, Bengio, Hinton; Nature, 2015)", u: "https://doi.org/10.1038/nature14539", k: "paper", unverified: true }, { t: "ACM A.M. Turing Award 2018 (Bengio, Hinton, LeCun)", u: "https://www.acm.org/media-center/2019/march/turing-award-2018", k: "article" }, { t: "Deep learning", u: "https://en.wikipedia.org/wiki/Deep_learning", k: "wiki" }, { t: "Deep Learning (Goodfellow, Bengio, Courville)", u: "https://www.deeplearningbook.org/", k: "book" }],
  learnMore: [{ t: "Karpathy: Neural Networks, Zero to Hero", u: "https://karpathy.ai/zero-to-hero.html", k: "course" }, { t: "3Blue1Brown: Neural networks", u: "https://www.3blue1brown.com/topics/neural-networks", k: "video" }, { t: "fast.ai Practical Deep Learning", u: "https://course.fast.ai/", k: "course" }]
},
{
  id: "gpu-computing", checked: "2026-12", name: "GPU Computing", group: "Hardware & Data", level: 1, era: "deep", year: 2009,
  eli5: "Graphics chips can do thousands of small calculations at once, which is exactly what neural networks need, so they made big AI training possible.",
  analogy: "A single master chef (CPU) can cook any dish but one at a time. A GPU is a huge kitchen of thousands of cooks who each only chop vegetables, which is perfect when you need a mountain of chopping done at once.",
  explain: [
    "Neural network training is dominated by multiplying huge grids of numbers (matrices). Those operations can be split into many independent pieces. Graphics processing units (GPUs), built to shade millions of pixels in parallel for video games, are good at exactly this.",
    "Researchers began using GPUs for general computing in the 2000s. NVIDIA's CUDA, released in 2007, made them programmable for non-graphics work. By 2009, studies such as Raina, Madhavan and Ng showed large speedups for deep networks, and in 2012 AlexNet was trained on two GPUs, a turning point for deep learning.",
    "Since then hardware has specialized further. NVIDIA added tensor cores for fast matrix math, and companies built dedicated accelerators such as Google's TPUs. Frontier models are trained on clusters of thousands of chips linked by fast networks.",
    "Compute became a strategic resource. It drives cost, energy use and who can afford to train frontier models, and memory bandwidth, not just raw speed, is often the bottleneck."
  ],
  steps: ["Express training as big matrix operations.", "Split the work across thousands of GPU cores.", "Do the math in parallel.", "Combine results and repeat for the next batch."],
  whyItMatters: "Cheap parallel compute is one of the three pillars, with data and algorithms, behind the deep learning boom.",
  limits: "Chips are expensive and power-hungry, supply is concentrated, and memory limits model size per chip.",
  misconceptions: ["Myth: AI runs on regular computer processors. Reality: serious training depends on GPUs or similar accelerators."],
  related: ["deep-learning", "cnn", "ai-chips-tpus", "data-centers-energy"],
  people: ["jensen-huang", "andrew-ng", "alex-krizhevsky"],
  sources: [{ t: "Graphics processing unit", u: "https://en.wikipedia.org/wiki/Graphics_processing_unit", k: "wiki" }, { t: "CUDA", u: "https://en.wikipedia.org/wiki/CUDA", k: "wiki" }, { t: "Large-scale deep unsupervised learning using graphics processors (Raina et al., 2009)", u: "https://doi.org/10.1145/1553374.1553486", k: "paper" }],
  learnMore: [{ t: "Epoch AI: Trends in compute", u: "https://epoch.ai/trends", k: "data" }, { t: "Stanford AI Index", u: "https://aiindex.stanford.edu/", k: "data" }]
},
{
  id: "big-data-datasets", checked: "2026-12", name: "Big Data & Datasets", group: "Hardware & Data", level: 1, era: "ml", year: 2009,
  eli5: "AI learns from examples, and the internet gave us enormous piles of them, such as millions of labeled photos.",
  analogy: "A medical student who sees ten patients learns little; one who sees ten million learns patterns no textbook lists. More varied experience gives sharper judgment.",
  explain: [
    "Statistical learning gets better with data. By the 2000s the web, smartphones and cheap storage produced oceans of text, images and clicks. A well-known 2009 article by Google researchers, 'The Unreasonable Effectiveness of Data', argued that simple models on a lot of data can beat clever models on little.",
    "Benchmark datasets set the pace of the field. Fei-Fei Li's ImageNet, launched in 2009, contained millions of images labeled by crowd workers into thousands of categories. Its annual challenge made progress measurable and set the stage for AlexNet in 2012. Others include MNIST for digits, COCO for object detection and Common Crawl, a huge web archive widely used for language models.",
    "Quality matters as much as quantity. Datasets carry human biases, errors, copyright questions and privacy concerns. Studies found label mistakes even in famous test sets, and some collections reflected narrow demographics. Careful curation, documentation (such as 'datasheets for datasets') and filtering have become central practice.",
    "For language models, the trend moved from labeled data to enormous unlabeled text with self-supervision, and now increasingly to curated and synthetic data."
  ],
  steps: ["Collect raw data from the world.", "Clean, filter and de-duplicate it.", "Label it, or let the model supervise itself.", "Split into training, validation and test sets."],
  whyItMatters: "Data fuels modern AI; the datasets chosen decide what models can do and whom they serve poorly.",
  limits: "Biased, noisy or stolen data produces biased, noisy or contested models; big does not mean representative.",
  misconceptions: ["Myth: More data always helps. Reality: low-quality or duplicated data can hurt."],
  related: ["supervised-learning", "deep-learning", "evaluation-benchmarks", "synthetic-data"],
  people: ["fei-fei-li", "yann-lecun", "timnit-gebru"],
  sources: [{ t: "ImageNet", u: "https://en.wikipedia.org/wiki/ImageNet", k: "wiki" }, { t: "ImageNet project", u: "https://www.image-net.org/", k: "official" }, { t: "Datasheets for Datasets (Gebru et al.)", u: "https://arxiv.org/abs/1803.09010", k: "paper", unverified: true }],
  learnMore: [{ t: "Our World in Data: Artificial Intelligence", u: "https://ourworldindata.org/artificial-intelligence", k: "data" }, { t: "MNIST database", u: "https://en.wikipedia.org/wiki/MNIST_database", k: "wiki" }, { t: "Common Crawl", u: "https://commoncrawl.org/", k: "data" }]
},
{
  id: "word-embeddings", checked: "2026-12", name: "Word Embeddings", group: "Language", level: 2, era: "deep", year: 2013, viz: "embeddings",
  eli5: "Give every word a spot on a giant map so that words with similar meanings sit close together, which lets computers do math with meaning.",
  analogy: "Imagine pinning every word to a map of a city where related words live in the same neighborhood. 'Cat' and 'dog' are neighbors; 'banana' is across town.",
  explain: [
    "Computers need numbers, not words. The simplest idea assigns each word its own ID, which says nothing about meaning. A word embedding instead represents each word as a list of a few hundred numbers (a vector), learned so that words used in similar contexts get similar vectors. The idea echoes linguist J. R. Firth's saying that you know a word by the company it keeps.",
    "In 2013 Tomas Mikolov and colleagues at Google released word2vec, a fast method that trains a small network to predict a word from its neighbors (or the reverse). The resulting vectors showed striking regularities: roughly, vector('king') minus vector('man') plus vector('woman') lands near vector('queen'). Stanford's GloVe (2014) offered a related approach.",
    "Directions in the space capture relationships like gender, tense or country-capital. Distances show similarity, so a search for 'car' can surface 'automobile'.",
    "Embeddings also soak up biases from text, such as stereotyped associations, which researchers documented and tried to reduce. Static word vectors give each word one meaning; modern models such as BERT and GPT produce context-dependent embeddings, so 'bank' differs by sentence."
  ],
  steps: ["Slide a window over lots of text.", "Train a small network to predict words from their neighbors.", "Keep the learned vector for each word.", "Compare vectors with distance or angle to measure similarity."],
  whyItMatters: "They turned language into geometry and paved the way for neural language understanding and semantic search.",
  limits: "One vector per word ignores multiple meanings, and the vectors reflect biases in their training text.",
  misconceptions: ["Myth: The king-queen arithmetic is exact. Reality: it is approximate and cherry-picked examples look better than average ones."],
  related: ["embeddings-semantic", "language-model", "dimensionality-reduction", "tokenization"],
  people: ["tomas-mikolov", "jeffrey-pennington", "yoshua-bengio", "jeff-dean"],
  sources: [{ t: "Efficient Estimation of Word Representations in Vector Space (Mikolov et al., 2013)", u: "https://arxiv.org/abs/1301.3781", k: "paper" }, { t: "Word embedding", u: "https://en.wikipedia.org/wiki/Word_embedding", k: "wiki" }, { t: "Word2vec", u: "https://en.wikipedia.org/wiki/Word2vec", k: "wiki" }],
  learnMore: [{ t: "Jay Alammar: The Illustrated Word2vec", u: "https://jalammar.github.io/illustrated-word2vec/", k: "article" }, { t: "Stanford CS224n", u: "https://web.stanford.edu/class/cs224n/", k: "course" }, { t: "Jurafsky & Martin: Vector Semantics and Embeddings", u: "https://web.stanford.edu/~jurafsky/slp3/", k: "book" }]
}
);
