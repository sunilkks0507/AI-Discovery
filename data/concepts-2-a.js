(globalThis.AI = globalThis.AI || {}); AI.concepts = AI.concepts || [];
AI.concepts.push(
{
  id: "sequence-to-sequence", checked: "2026-12", name: "Sequence-to-Sequence Models", group: "Language", level: 2, era: "deep", year: 2014,
  eli5: "A sequence-to-sequence model reads a whole sentence, squeezes its meaning into a note, and then writes a new sentence from that note, like translating English into French.",
  analogy: "Imagine a human interpreter who listens to a full speech, jots down a short summary on a sticky note, and then gives the speech in another language using only that note. The listening half is the encoder; the speaking half is the decoder.",
  explain: [
    "Many useful tasks turn one list of things into another list whose length can be different: a French sentence into an English one, a long article into a short summary, a question into an answer. Older neural networks wanted inputs and outputs of a fixed size, so they struggled with this. In 2014, groups at Google (Sutskever, Vinyals and Le) and at Montreal and elsewhere (Cho and colleagues) showed that two recurrent networks, usually LSTMs or GRUs, could be chained to handle it.",
    "The first network, the encoder, reads the input one token at a time and updates an internal memory as it goes. When it reaches the end, that memory is a vector of numbers meant to capture the meaning of the whole input. The second network, the decoder, starts from that vector and produces the output one token at a time, feeding each word it just wrote back in as context for the next.",
    "This 'encoder-decoder' design was a big step: machine translation systems built this way soon rivalled the carefully engineered phrase-based systems that had dominated for years. It also made the recipe general. The same shape works for summarisation, dialogue, speech recognition and even image captioning (swap the text encoder for a vision encoder).",
    "But squeezing a long sentence into one fixed-size vector is a bottleneck: details get lost, and quality drops on long inputs. The fix, attention, let the decoder look back at every part of the input while writing. That idea grew into the Transformer, which kept the encoder-decoder layout but dropped the recurrence."
  ],
  steps: ["The encoder reads the input tokens one by one, updating a hidden state.", "The final hidden state (the 'context vector') summarises the input.", "The decoder starts from that vector and predicts the first output token.", "Each predicted token is fed back in to predict the next, until an end-of-sequence token appears."],
  whyItMatters: "It turned translation and many text-generation problems into one clean neural recipe, and its bottleneck directly motivated attention and the Transformer, the foundation of today's language models.",
  limits: "The single fixed-size summary loses information on long inputs, recurrent networks are slow to train because they process tokens in order, and errors can snowball as the decoder feeds on its own mistakes.",
  misconceptions: ["Myth: The model translates word by word. Reality: it first builds an internal representation of the whole sentence, then generates the output, which is why word order can change."],
  related: ["recurrent-networks", "lstm", "attention-mechanism", "transformer", "language-model"], people: ["ilya-sutskever", "kyunghyun-cho", "yoshua-bengio", "oriol-vinyals"],
  sources: [{ t: "Sequence to Sequence Learning with Neural Networks (Sutskever, Vinyals, Le)", u: "https://arxiv.org/abs/1409.3215", k: "paper" }, { t: "Learning Phrase Representations using RNN Encoder-Decoder (Cho et al.)", u: "https://arxiv.org/abs/1406.1078", k: "paper" }],
  learnMore: [{ t: "Visualizing seq2seq models with attention (Jay Alammar)", u: "https://jalammar.github.io/visualizing-neural-machine-translation-mechanics-of-seq2seq-models-with-attention/", k: "article" }, { t: "Stanford CS224n: NLP with Deep Learning", u: "https://web.stanford.edu/class/cs224n/", k: "course" }]
},
{
  id: "attention-mechanism", checked: "2026-12", name: "Attention Mechanism", group: "Neural Nets", level: 2, era: "deep", year: 2014,
  eli5: "Attention lets a model decide, for each thing it is about to write, which parts of the input are most worth looking at right now.",
  analogy: "When you translate a sentence, you do not hold the whole thing in your head at once. Your eyes jump back to the specific word you are working on. Attention gives a neural network that same ability to glance back and focus.",
  explain: [
    "Early encoder-decoder translators compressed a whole sentence into one vector, which was a bottleneck. In 2014, Dzmitry Bahdanau, Kyunghyun Cho and Yoshua Bengio proposed letting the decoder look at all the encoder's intermediate states and take a weighted mix of them each time it produces a word. The weights say 'how relevant is each input word to the word I am writing now?'",
    "Those weights are computed, not hand-set. The decoder compares what it currently needs (a query) to a description of each input position (a key), turns the match scores into percentages with a softmax, and blends the corresponding values. Everything is differentiable, so training with backpropagation automatically teaches the model where to look. When researchers plotted the weights for translation, they often lined up with sensible word alignments, such as an adjective jumping across a noun when languages order them differently.",
    "Luong and colleagues soon simplified the scoring, and attention spread to captioning, speech and reading comprehension. The big leap came in 2017: the 'Attention Is All You Need' paper showed that attention alone, with no recurrent network at all, could do the job better and train far faster in parallel.",
    "So attention is the seed idea of modern AI language systems: instead of cramming everything into one memory, keep the whole input available and learn a soft, flexible lookup into it."
  ],
  steps: ["For the current output step, form a query describing what is needed.", "Score the query against a key for every input position.", "Convert scores into weights that sum to 1 (softmax).", "Take the weighted average of the input values and use it as extra context."],
  whyItMatters: "Attention removed the fixed-size bottleneck, improved translation of long sentences, and became the core building block of Transformers and therefore of today's large language models.",
  limits: "Comparing every position with every other costs time and memory that grows with the square of the length. Attention weights also make a handy picture, but they are not a guaranteed explanation of why a model answered as it did.",
  misconceptions: ["Myth: Attention means the model 'pays attention' like a person. Reality: it is a learned weighted average, a mathematical lookup."],
  related: ["sequence-to-sequence", "self-attention", "transformer", "recurrent-networks"], people: ["dzmitry-bahdanau", "kyunghyun-cho", "yoshua-bengio"],
  sources: [{ t: "Neural Machine Translation by Jointly Learning to Align and Translate", u: "https://arxiv.org/abs/1409.0473", k: "paper" }, { t: "Effective Approaches to Attention-based NMT (Luong et al.)", u: "https://arxiv.org/abs/1508.04025", k: "paper" }],
  learnMore: [{ t: "Attention? Attention! (Lilian Weng)", u: "https://lilianweng.github.io/posts/2018-06-24-attention/", k: "article" }, { t: "Attention and Augmented Recurrent Neural Networks (Distill)", u: "https://distill.pub/2016/augmented-rnns/", k: "article" }, { t: "3Blue1Brown: Attention in transformers, visually explained", u: "https://www.3blue1brown.com/lessons/attention", k: "video" }]
},
{
  id: "self-attention", checked: "2026-12", name: "Self-Attention", group: "Neural Nets", level: 2, era: "transformer", year: 2017, viz: "attention",
  eli5: "In self-attention, every word in a sentence looks at all the other words to work out what it really means in this sentence.",
  analogy: "Picture a classroom where each student can ask every classmate 'who is relevant to me?' and then update their own notes from the most helpful answers. The word 'bank' asks around, hears 'river' nearby, and decides it is not about money.",
  explain: [
    "Ordinary attention connects two different sequences, such as a French sentence and its English translation. Self-attention connects a sequence to itself: each token gathers information from every other token in the same text. This is how a model works out that 'it' in 'The trophy did not fit in the suitcase because it was too big' refers to the trophy.",
    "Each token is turned into three vectors by learned matrices: a query ('what am I looking for?'), a key ('what do I offer?') and a value ('what do I pass on if chosen?'). The query of one token is compared to the keys of all tokens, scores become weights through a softmax, and the token's new representation is the weighted sum of the values. Run this for every token at once and you get a whole sentence of context-aware vectors.",
    "Real models use many 'heads' in parallel, each free to learn a different kind of relationship, such as grammar, nearby words or who did what to whom. Stacking many layers lets later layers build on earlier ones. Because every token can reach every other in one step and all tokens are processed at once, GPUs can run it very efficiently, which is a big reason Transformers scale.",
    "Self-attention itself ignores word order, so Transformers add position information (positional encodings or rotary embeddings) to the tokens. In generative models, a causal mask stops each token from peeking at future tokens."
  ],
  steps: ["Turn each token into a query, key and value vector.", "Score every query against every key (dot product, scaled).", "Softmax the scores into attention weights.", "Mix the value vectors with those weights to get the token's new representation.", "Repeat with multiple heads and across many layers."],
  whyItMatters: "It lets a model relate any two words however far apart, in parallel, and is the central operation inside every Transformer-based language, vision and multimodal model.",
  limits: "Cost grows with the square of the sequence length, which makes very long inputs expensive. Techniques like FlashAttention, sparse attention and state-space models attack this.",
  misconceptions: ["Myth: Attention weights tell you exactly why the model made its decision. Reality: they are one ingredient among many, and interpreting them as full explanations is contested."],
  related: ["attention-mechanism", "transformer", "flash-attention", "long-context", "state-space-models"], people: ["ashish-vaswani", "noam-shazeer", "jakob-uszkoreit"],
  sources: [{ t: "Attention Is All You Need (Vaswani et al.)", u: "https://arxiv.org/abs/1706.03762", k: "paper" }, { t: "The Illustrated Transformer (Jay Alammar)", u: "https://jalammar.github.io/illustrated-transformer/", k: "article" }],
  learnMore: [{ t: "3Blue1Brown: Attention in transformers, visually explained", u: "https://www.3blue1brown.com/lessons/attention", k: "video" }, { t: "Karpathy: Let's build GPT from scratch", u: "https://www.youtube.com/watch?v=kCc8FmEb1nY", k: "video" }, { t: "Stanford CS224n", u: "https://web.stanford.edu/class/cs224n/", k: "course" }]
},
{
  id: "transformer", checked: "2026-12", name: "The Transformer", group: "Neural Nets", level: 2, era: "transformer", year: 2017,
  eli5: "The Transformer is the neural-network design behind ChatGPT, Claude and most modern AI. It reads all the words at once and lets them talk to each other.",
  analogy: "Older language models were like a person reading a book one word at a time through a keyhole. A Transformer lays out the whole page and lets every word whisper to every other word at the same moment.",
  explain: [
    "In June 2017, eight researchers, most of them at Google, published 'Attention Is All You Need'. They proposed an architecture for translation that threw out recurrence and relied entirely on attention. It trained much faster, because all positions are processed in parallel, and it reached state-of-the-art translation quality.",
    "A Transformer is a stack of identical blocks. Each block has a self-attention layer, where tokens exchange information, followed by a small feed-forward network applied to each token. Around them sit residual connections and normalisation that keep very deep stacks trainable. The original had an encoder to read the input and a decoder to write the output; later models kept only one half: BERT is encoder-only, GPT is decoder-only.",
    "Why did it take over? Parallelism made training on huge GPU and TPU clusters practical, and it kept getting better as data, model size and compute grew, which is the pattern described by scaling laws. Soon it moved beyond text: Vision Transformers for images, Whisper for speech, AlphaFold's attention modules for proteins, and multimodal models that mix several kinds of data.",
    "Between 2018 and 2020, BERT and GPT-style pretraining turned the Transformer into a general-purpose foundation that one lab trains once and many people adapt. Almost every headline AI system of the 2020s rests on some variation of it."
  ],
  steps: ["Split text into tokens and map each to an embedding vector.", "Add position information.", "Pass through many blocks of self-attention plus feed-forward layers.", "Read off predictions, such as the next-token probabilities."],
  whyItMatters: "It is the architecture that made large-scale pretraining practical and unified language, vision, audio and code under one design.",
  limits: "Attention costs grow quadratically with input length, models need enormous data and compute, and they can state falsehoods fluently. Alternatives such as state-space models are being explored for efficiency.",
  misconceptions: ["Myth: 'Transformer' means a robot or electrical device. Reality: the name only hints at how the model transforms one representation of the data into another.", "Myth: Google alone built today's LLMs. Reality: Google invented the architecture, but OpenAI, Anthropic, Meta and many others developed it further."],
  related: ["self-attention", "attention-mechanism", "bert", "gpt", "scaling-laws", "vision-transformers"], people: ["ashish-vaswani", "noam-shazeer", "niki-parmar", "jakob-uszkoreit", "llion-jones", "aidan-gomez", "lukasz-kaiser", "illia-polosukhin"],
  sources: [{ t: "Attention Is All You Need", u: "https://arxiv.org/abs/1706.03762", k: "paper" }, { t: "Transformer (deep learning architecture), Wikipedia", u: "https://en.wikipedia.org/wiki/Transformer_(deep_learning_architecture)", k: "wiki", unverified: true }],
  learnMore: [{ t: "The Illustrated Transformer (Jay Alammar)", u: "https://jalammar.github.io/illustrated-transformer/", k: "article" }, { t: "Karpathy: Let's build GPT from scratch", u: "https://www.youtube.com/watch?v=kCc8FmEb1nY", k: "video" }, { t: "3Blue1Brown: But what is a GPT?", u: "https://www.3blue1brown.com/lessons/gpt", k: "video" }, { t: "Hugging Face LLM Course", u: "https://huggingface.co/learn/llm-course", k: "course" }]
},
{
  id: "tokenization", checked: "2026-12", name: "Tokenization", group: "Language", level: 1, era: "transformer", year: 2015, viz: "tokenizer",
  eli5: "Before an AI can read text, it chops the text into small pieces called tokens, like cutting a sentence into puzzle pieces. Each piece gets a number.",
  analogy: "Think of LEGO. A model cannot swallow a whole sentence, but it can work with a box of standard bricks. Common words are one big brick, rare words are built from several smaller bricks, and any text can be assembled from the set.",
  explain: [
    "Neural networks work on numbers, not letters. So the first step in any language model is a tokenizer, which splits text into tokens and maps each token to an integer id. Splitting by whole words fails on rare or new words; splitting by single characters makes sequences very long. The sweet spot is subword tokens.",
    "A popular recipe is byte-pair encoding (BPE). Start with single characters or bytes, repeatedly find the most frequent adjacent pair in a big text collection, and merge it into a new token. After tens of thousands of merges you have a vocabulary where frequent words like 'the' are single tokens and unusual words split into familiar chunks. BPE was adapted for neural translation by Sennrich, Haddow and Birch in 2015; SentencePiece, GPT-style byte-level BPE and related methods followed.",
    "Tokens explain several odd behaviours. A model's context window and its pricing are counted in tokens, not words (in English a token is roughly three-quarters of a word, but this varies). Languages that the tokenizer saw less of are split into more tokens, making them costlier. And because the model sees chunks rather than letters, tasks like counting the letters in 'strawberry' or reversing a string can trip it up.",
    "After tokenization, each token id is looked up in a table to produce an embedding vector, which is what the Transformer actually processes."
  ],
  steps: ["Collect a large text sample and start from bytes or characters.", "Repeatedly merge the most frequent neighbouring pair into one token.", "Stop at the chosen vocabulary size (often tens of thousands to a few hundred thousand).", "At use time, split new text using the learned merges and look up ids."],
  whyItMatters: "Tokens are the model's alphabet. They decide cost, context length, multilingual fairness and some of the odd mistakes LLMs make.",
  limits: "Tokenizers are fixed after training, are biased towards the languages and code they saw, and hide character-level structure from the model.",
  misconceptions: ["Myth: One token equals one word. Reality: tokens can be words, word pieces, punctuation or even single bytes."],
  related: ["language-model", "word-embeddings", "embeddings-semantic", "transformer", "long-context"], people: ["rico-sennrich", "andrej-karpathy"],
  sources: [{ t: "Neural Machine Translation of Rare Words with Subword Units (Sennrich et al.)", u: "https://arxiv.org/abs/1508.07909", k: "paper" }, { t: "SentencePiece (Kudo and Richardson)", u: "https://arxiv.org/abs/1808.06226", k: "paper" }],
  learnMore: [{ t: "Karpathy: Let's build the GPT Tokenizer", u: "https://www.youtube.com/watch?v=zduSFxRajkE", k: "video" }, { t: "Hugging Face LLM Course: Tokenizers", u: "https://huggingface.co/learn/llm-course", k: "course" }]
},
{
  id: "pretraining", checked: "2026-12", name: "Pretraining", group: "Training & Efficiency", level: 2, era: "transformer", year: 2018,
  eli5: "Pretraining is a model's long 'reading phase', where it studies a gigantic pile of text to learn language and general knowledge before being taught any specific job.",
  analogy: "It is like a person who spends years reading everything in a huge library before choosing a profession. They have no specific training yet, but they know a great deal about the world and how language works, which makes any later specialised training far faster.",
  explain: [
    "Training a model from scratch for each task, with hand-labelled examples, was slow and data-hungry. The pretraining idea flips this: first train a large model on a general task using data that needs no human labels, then adapt it. In language, the natural task is self-supervised: hide part of the text and have the model predict it. GPT-style models predict the next token; BERT-style models predict masked-out tokens.",
    "Because the 'answers' are already in the text, you can use trillions of tokens from web pages, books, code and papers. To predict the next word well across all that material, a model has to pick up grammar, facts, styles, simple reasoning patterns and much more. It does not store the text neatly; it compresses statistical regularities into billions of numerical weights.",
    "Pretraining is by far the most expensive stage: weeks or months on thousands of accelerators for the biggest systems. It produces a 'base model' that is good at continuing text, but not yet a helpful assistant. Later stages like instruction tuning, RLHF and fine-tuning shape the base model into a useful and safer product.",
    "The approach was prefigured in computer vision by ImageNet pretraining, then ULMFiT (2018), GPT-1 and BERT showed it for language, and scaling it up led to modern foundation models."
  ],
  steps: ["Gather and clean a huge, varied text collection.", "Tokenize it.", "Train to predict hidden or next tokens, adjusting weights by gradient descent.", "Save the result as a base model for later adaptation."],
  whyItMatters: "It is the stage where almost all of a model's knowledge and skill comes from, and it allowed one model to be reused for countless tasks.",
  limits: "It is very costly, inherits biases and errors from its data, can memorise some training text, and its knowledge stops at a cutoff date.",
  misconceptions: ["Myth: The model keeps a copy of the internet and looks things up. Reality: it keeps learned weights, not documents, though it can sometimes reproduce memorised passages."],
  related: ["language-model", "transfer-learning", "fine-tuning", "instruction-tuning", "scaling-laws", "synthetic-data"], people: ["alec-radford", "jacob-devlin", "jeremy-howard"],
  sources: [{ t: "Universal Language Model Fine-tuning for Text Classification (Howard and Ruder)", u: "https://arxiv.org/abs/1801.06146", k: "paper" }, { t: "BERT: Pre-training of Deep Bidirectional Transformers", u: "https://arxiv.org/abs/1810.04805", k: "paper" }],
  learnMore: [{ t: "Karpathy: Intro to Large Language Models", u: "https://www.youtube.com/watch?v=zjkBMFhNj_g", k: "video" }, { t: "Stanford CS336: Language Modeling from Scratch", u: "https://stanford-cs336.github.io/spring2025/", k: "course" }]
},
{
  id: "language-model", checked: "2026-12", name: "Language Model", group: "Language", level: 1, era: "ml", year: 2003, viz: "markov-text",
  eli5: "A language model is a program that guesses which word comes next. Chain enough good guesses together and it can write whole paragraphs.",
  analogy: "Your phone's keyboard suggests the next word as you type. A large language model is the same idea trained on a vast library, so its guesses can stretch into essays, code and conversation.",
  explain: [
    "A language model assigns probabilities to what text is likely. Given 'The cat sat on the', it should say 'mat' or 'sofa' are far more likely than 'democracy'. Early versions were n-gram models that simply counted how often short word sequences appeared. Claude Shannon even played with such statistics in the 1940s and 50s.",
    "In 2003, Yoshua Bengio and colleagues introduced a neural language model that represented words as learnable vectors, letting it generalise across similar words. Recurrent networks and LSTMs improved the memory of context, and in 2017 the Transformer made it practical to train on vastly larger data. A 'large language model' (LLM) is simply this idea scaled up to billions of parameters and trillions of tokens.",
    "To generate text, the model outputs a probability for every token in its vocabulary, one token is picked (greedily, or randomly according to temperature and top-p settings), appended to the text, and the process repeats. This is called autoregressive generation. The same machinery, after extra training, powers chat assistants.",
    "Predicting the next token sounds modest, but doing it well across all human writing forces the model to pick up grammar, facts, reasoning habits and styles. That is why one simple objective produces such broad abilities, and also why the models can sound confident while being wrong."
  ],
  steps: ["Turn the text so far into tokens.", "Compute a probability for every possible next token.", "Choose one token (more or less randomly, depending on settings).", "Append it and repeat until done."],
  whyItMatters: "Language modelling is the objective behind GPT, Claude, Gemini and Llama. Nearly every modern text AI is a language model with extra training.",
  limits: "A language model optimises for plausible text, not guaranteed truth. It can hallucinate, repeat training biases, and has no built-in way to check facts.",
  misconceptions: ["Myth: It only copies and pastes text it has seen. Reality: it generates new sequences from learned patterns, though it can sometimes reproduce memorised text.", "Myth: It is 'just autocomplete', so nothing interesting happens inside. Reality: the objective is simple, but what the network learns to do it well is still being studied."],
  related: ["tokenization", "pretraining", "gpt", "transformer", "hallucination", "hidden-markov-models"], people: ["claude-shannon", "yoshua-bengio", "alec-radford"],
  sources: [{ t: "A Neural Probabilistic Language Model (Bengio et al., JMLR)", u: "https://jmlr.org/papers/v3/bengio03a.html", k: "paper" }, { t: "Language model, Wikipedia", u: "https://en.wikipedia.org/wiki/Language_model", k: "wiki", unverified: true }],
  learnMore: [{ t: "Karpathy: Intro to Large Language Models", u: "https://www.youtube.com/watch?v=zjkBMFhNj_g", k: "video" }, { t: "Karpathy: The spelled-out intro to language modeling (makemore)", u: "https://www.youtube.com/watch?v=PaCmpygFfXo", k: "video" }, { t: "Stanford CS224n", u: "https://web.stanford.edu/class/cs224n/", k: "course" }]
},
{
  id: "bert", checked: "2026-12", name: "BERT", group: "Language", level: 2, era: "transformer", year: 2018,
  eli5: "BERT is a language model that learns by playing fill-in-the-blank with text, reading words from both sides, so it understands sentences very well.",
  analogy: "GPT is like writing a story left to right with no peeking. BERT is like a student doing a cloze test: 'The ___ barked at the mailman.' To fill the gap well, you read the words on both sides.",
  explain: [
    "BERT (Bidirectional Encoder Representations from Transformers) was released by Google researchers in October 2018. It uses the encoder half of the Transformer and is pretrained on a task called masked language modelling: about 15 percent of tokens are hidden and the model must recover them. Because the model sees context from both left and right, its representation of each word reflects the full sentence.",
    "The original paper also used a second task, next-sentence prediction, though later work questioned how much it helped. After pretraining on large text corpora, BERT could be fine-tuned with a small extra layer on tasks such as question answering, sentiment analysis, and sentence-pair classification, and it set new records on many benchmarks at the time, including GLUE and SQuAD.",
    "Google began using BERT-based models in Search in late 2019 to better understand queries. Variants like RoBERTa, ALBERT, DistilBERT and domain models (for science, law, medicine) followed, and 'BERTology' became a field studying what such models learn.",
    "BERT is not built to write long text, since masked modelling does not generate left to right. As decoder-only models like GPT grew dramatically in scale and ability, the spotlight moved there, yet encoder models remain widely used for search, classification and producing embeddings, because they are small, fast and good at representing meaning."
  ],
  steps: ["Hide some tokens in a sentence with a [MASK] symbol.", "Pass the whole sentence through a Transformer encoder.", "Predict the hidden tokens from context on both sides.", "Later, fine-tune the pretrained encoder on a specific labelled task."],
  whyItMatters: "BERT proved that pretrain-then-fine-tune works for language understanding and made strong NLP accessible to many teams, triggering the 'foundation model' era.",
  limits: "It cannot generate fluent long text, has a limited input length (512 tokens in the original), and needs fine-tuning for each task.",
  misconceptions: ["Myth: BERT is a chatbot. Reality: it produces representations of text and is meant to be fine-tuned, not to converse."],
  related: ["transformer", "pretraining", "gpt", "fine-tuning", "embeddings-semantic", "transfer-learning"], people: ["jacob-devlin", "ming-wei-chang", "kenton-lee", "kristina-toutanova"],
  sources: [{ t: "BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding", u: "https://arxiv.org/abs/1810.04805", k: "paper" }, { t: "BERT (language model), Wikipedia", u: "https://en.wikipedia.org/wiki/BERT_(language_model)", k: "wiki", unverified: true }],
  learnMore: [{ t: "The Illustrated BERT, ELMo, and co. (Jay Alammar)", u: "https://jalammar.github.io/illustrated-bert/", k: "article" }, { t: "Hugging Face LLM Course", u: "https://huggingface.co/learn/llm-course", k: "course" }]
},
{
  id: "gpt", checked: "2026-12", name: "GPT (Generative Pre-trained Transformer)", group: "Language", level: 2, era: "transformer", year: 2018, viz: "sampling-temperature",
  eli5: "GPT is a family of AI models that learned to write by predicting the next word over and over on huge amounts of text. ChatGPT is built on this idea.",
  analogy: "Imagine a very well-read storyteller who always continues whatever you start. Give the opening of a story, a recipe or a question, and they carry on in the same style. The 'temperature' knob decides whether they play it safe or take creative risks.",
  explain: [
    "OpenAI introduced GPT in 2018: a decoder-only Transformer pretrained to predict the next token, then fine-tuned for tasks. GPT-2 (2019, 1.5 billion parameters) wrote surprisingly coherent paragraphs, and OpenAI at first staged its release over worries about misuse. GPT-3 (2020, 175 billion parameters) showed that a big enough model could perform new tasks from a few examples in the prompt without any retraining.",
    "The recipe: pretrain a decoder-only Transformer on a vast corpus; then, for a chat product, add instruction tuning and reinforcement learning from human feedback so the model follows requests and behaves helpfully. ChatGPT (November 2022) brought this to the public, and 'GPT' became a household term. Other labs build similar models (Claude, Gemini, Llama), so 'GPT-style' describes the architecture family while 'GPT' with a number is OpenAI's product line.",
    "When writing, the model produces a probability distribution over possible next tokens. Sampling settings control the choice. A low temperature makes it pick the most likely token almost always, giving steady, repeatable text. A higher temperature flattens the distribution, so less likely tokens appear more often, adding variety and risk. Top-p (nucleus) sampling restricts choice to the smallest set of tokens whose probabilities add up to p.",
    "Details of the largest later models, such as parameter counts and training data, are often not published, so claims about them should be treated with care."
  ],
  steps: ["Pretrain a decoder-only Transformer to predict the next token.", "Optionally instruction-tune and align it with human feedback.", "At use time, feed the prompt, get next-token probabilities.", "Sample a token using temperature or top-p, append, and repeat."],
  whyItMatters: "GPT-style models showed that scaling a simple next-token objective yields general-purpose language ability, and launched the mass-market AI assistant era.",
  limits: "They can hallucinate, reflect training biases, have a knowledge cutoff, and are sensitive to wording. Randomness in sampling means answers can differ between runs.",
  misconceptions: ["Myth: GPT means any chatbot. Reality: it is a specific architecture style and OpenAI's model line.", "Myth: Temperature 0 makes the model always right. Reality: it only makes it consistent, not correct."],
  related: ["transformer", "language-model", "pretraining", "in-context-learning", "instruction-tuning", "rlhf", "scaling-laws"], people: ["alec-radford", "ilya-sutskever", "tom-brown", "sam-altman", "dario-amodei"],
  sources: [{ t: "Language Models are Few-Shot Learners (GPT-3)", u: "https://arxiv.org/abs/2005.14165", k: "paper" }, { t: "GPT-4 Technical Report", u: "https://arxiv.org/abs/2303.08774", k: "paper" }, { t: "Generative pre-trained transformer, Wikipedia", u: "https://en.wikipedia.org/wiki/Generative_pre-trained_transformer", k: "wiki", unverified: true }],
  learnMore: [{ t: "The Illustrated GPT-2 (Jay Alammar)", u: "https://jalammar.github.io/illustrated-gpt2/", k: "article" }, { t: "Karpathy: Let's build GPT from scratch", u: "https://www.youtube.com/watch?v=kCc8FmEb1nY", k: "video" }, { t: "3Blue1Brown: But what is a GPT?", u: "https://www.3blue1brown.com/lessons/gpt", k: "video" }]
},
{
  id: "scaling-laws", checked: "2026-12", name: "Scaling Laws", group: "Training & Efficiency", level: 2, era: "transformer", year: 2020, viz: "scaling-laws",
  eli5: "Scaling laws say that if you make a model bigger and feed it more data and compute, it gets better in a smooth, predictable way.",
  analogy: "It is like training for a marathon: more weekly miles reliably improves your time, though each extra mile helps a little less. The surprising part for AI is that the curve is smooth across many orders of magnitude, so you can forecast.",
  explain: [
    "In 2020, a team at OpenAI led by Jared Kaplan measured how a language model's error (its loss on held-out text) changes as they vary the number of parameters, the amount of data and the compute spent. The relationships followed power laws: plot them on log-log axes and you get close to straight lines over many orders of magnitude, with architecture details mattering much less.",
    "That predictability changed strategy. Labs could train small models, fit the curve, and forecast how well a giant model would do before spending millions of dollars. It encouraged betting on scale, and fed the trend from GPT-2 to GPT-3 and beyond.",
    "In 2022, DeepMind's 'Chinchilla' paper (Hoffmann et al.) revised the recipe: for a fixed compute budget, earlier large models were too big and under-trained. A smaller model trained on more tokens, they found, can match or beat a much larger one, with a rough rule of thumb of scaling data and parameters together. Later practice often trains even beyond 'compute-optimal' because a smaller model is cheaper to run for millions of users.",
    "Scaling laws describe loss, not every ability, and their continued validity is debated. Debate also covers whether we will hit limits in high-quality data or energy, and whether new ideas such as reasoning at test time provide a different axis of scaling."
  ],
  steps: ["Train many models of different sizes with different data and compute.", "Plot test loss against each on log-log axes.", "Fit a power-law curve through the points.", "Use the curve to choose model size and data amount for a new, bigger run."],
  whyItMatters: "It turned model building from guesswork into forecasting, and explains why labs invested in huge clusters.",
  limits: "Loss going down does not map neatly to specific skills, data is finite, and extrapolation can fail. The laws are empirical, not a law of nature.",
  misconceptions: ["Myth: Bigger is always better. Reality: it depends on the balance of model size, data and compute (Chinchilla), and on the quality of data."],
  related: ["emergent-abilities", "pretraining", "gpt", "test-time-compute", "ai-chips-tpus", "data-centers-energy"], people: ["jared-kaplan", "dario-amodei", "jordan-hoffmann", "sam-mccandlish"],
  sources: [{ t: "Scaling Laws for Neural Language Models (Kaplan et al.)", u: "https://arxiv.org/abs/2001.08361", k: "paper" }, { t: "Training Compute-Optimal Large Language Models (Chinchilla)", u: "https://arxiv.org/abs/2203.15556", k: "paper" }],
  learnMore: [{ t: "Stanford CS336: Language Modeling from Scratch", u: "https://stanford-cs336.github.io/spring2025/", k: "course" }, { t: "Stanford AI Index Report", u: "https://aiindex.stanford.edu/report/", k: "data" }]
},
{
  id: "emergent-abilities", checked: "2026-12", name: "Emergent Abilities", group: "Language", level: 3, era: "generative", year: 2022,
  eli5: "Some skills seem to appear suddenly once an AI model gets big enough, even though smaller models could not do them at all.",
  analogy: "Water heated gradually stays liquid and then, at a precise temperature, boils. Some model abilities appear to behave similarly: near zero for small models, then they jump up at larger sizes. Whether it is a real boiling point or an artefact of how we measure is debated.",
  explain: [
    "In 2022, Jason Wei and colleagues surveyed tasks where performance stayed near random for small language models and then climbed sharply beyond a certain scale, such as multi-step arithmetic or some tasks from the BIG-bench collection. They called these 'emergent abilities': skills not present in smaller models but present in larger ones, and not obviously predictable by extrapolating from small ones.",
    "If true, this matters for forecasting and safety: a model might gain a capability, good or risky, without warning. It also fed excitement about scale.",
    "A 2023 paper by Schaeffer, Miranda and Koyejo, titled 'Are Emergent Abilities of Large Language Models a Mirage?', argued that many apparent jumps come from the metrics. All-or-nothing scores such as exact match make smooth improvements look like sudden leaps; with continuous metrics, progress looks gradual. The picture is more nuanced than either camp's slogan: some capabilities do seem to become reliable only at larger scales, but the 'suddenness' often depends on how success is defined.",
    "A practical lesson: do not assume what a model of a given size can or cannot do. Evaluate directly, and expect that prompting methods (like chain-of-thought) can unlock behaviours that standard tests miss."
  ],
  steps: ["Pick a task and measure it for models of many sizes.", "Plot a score against model scale.", "Look for a sharp change from near-chance to good performance.", "Check whether the jump persists under smoother metrics."],
  whyItMatters: "It shapes how we forecast AI capability and safety risks, and reminds us to test models rather than guess.",
  limits: "Whether true discontinuities exist is contested; results depend on metrics, prompts and which models are compared.",
  misconceptions: ["Myth: Emergence means the AI spontaneously gained consciousness or goals. Reality: in this literature it only means a measured skill rises sharply with scale."],
  related: ["scaling-laws", "in-context-learning", "chain-of-thought", "evaluation-benchmarks", "agi-asi"], people: ["jason-wei", "jared-kaplan", "rylan-schaeffer", "sanmi-koyejo"],
  sources: [{ t: "Emergent Abilities of Large Language Models (Wei et al.)", u: "https://arxiv.org/abs/2206.07682", k: "paper" }, { t: "Are Emergent Abilities of Large Language Models a Mirage?", u: "https://arxiv.org/abs/2304.15004", k: "paper" }],
  learnMore: [{ t: "Stanford AI Index Report", u: "https://aiindex.stanford.edu/report/", k: "data" }, { t: "Karpathy: Intro to Large Language Models", u: "https://www.youtube.com/watch?v=zjkBMFhNj_g", k: "video" }]
},
{
  id: "in-context-learning", checked: "2026-12", name: "In-Context Learning", group: "Language", level: 2, era: "transformer", year: 2020,
  eli5: "You can teach a big language model a new trick just by showing it a few examples in your message, with no retraining at all.",
  analogy: "It is like handing a skilled new employee three filled-in example forms and saying 'do the next one like these'. They figure out the pattern on the spot, and when they close the file, they have not permanently changed.",
  explain: [
    "GPT-3's 2020 paper made in-context learning famous. Instead of updating the model's weights for each task, the prompt itself contains the task: an instruction (zero-shot), a handful of input-output examples (few-shot), or a single example (one-shot). The model continues the pattern, translating, classifying or reformatting accordingly.",
    "Nothing in the network is changed by this. The 'learning' happens inside one forward pass as the examples sit in the context window, and it vanishes when the conversation is cleared. This is very different from training, where gradient descent adjusts weights.",
    "Why it works is an active research question. Hypotheses include that pretraining on varied text teaches the model to recognise task formats and infer what is wanted, and that Transformers can implement something like simple learning algorithms in their forward computation. Studies also show the exact examples, their order and format can strongly sway results, and sometimes labels in examples matter less than expected.",
    "In-context learning is the reason prompt design became a skill, and the reason retrieval-augmented generation works: put the relevant facts in the context and the model can use them. Longer context windows let more examples or documents fit."
  ],
  steps: ["Write an instruction describing the task.", "Add a few worked examples in a consistent format.", "Add the new input, leaving the answer blank.", "The model continues the pattern, producing the answer."],
  whyItMatters: "It turned language models into flexible tools: you program them with plain text instead of retraining, which opened AI to non-programmers.",
  limits: "Results are sensitive to prompt wording and example choice, the effect is temporary, and the context size limits how much you can show.",
  misconceptions: ["Myth: The model learns permanently from your chat examples. Reality: unless a product explicitly stores memories, nothing is changed in the weights."],
  related: ["prompt-engineering", "gpt", "chain-of-thought", "long-context", "rag", "fine-tuning"], people: ["tom-brown", "ilya-sutskever", "dario-amodei"],
  sources: [{ t: "Language Models are Few-Shot Learners", u: "https://arxiv.org/abs/2005.14165", k: "paper" }, { t: "Rethinking the Role of Demonstrations in In-Context Learning (Min et al.)", u: "https://arxiv.org/abs/2202.12837", k: "paper" }],
  learnMore: [{ t: "Prompt Engineering Guide", u: "https://www.promptingguide.ai/", k: "article" }, { t: "Lilian Weng: Prompt Engineering", u: "https://lilianweng.github.io/posts/2023-03-15-prompt-engineering/", k: "article" }]
},
{
  id: "prompt-engineering", checked: "2026-12", name: "Prompt Engineering", group: "Language", level: 1, era: "generative", year: 2021,
  eli5: "Prompt engineering is the skill of asking an AI in a clear, well-organised way so you get the answer you actually wanted.",
  analogy: "Briefing a smart but literal intern: if you say 'make it better', you get a random guess. If you explain the audience, the goal, give an example and say what format you want, the result improves a lot.",
  explain: [
    "A prompt is the text you give a model. Because language models respond to context, small changes in wording, order or structure can change the answer. Prompt engineering is the practice of designing prompts, systematically and by trial, to get reliable, useful outputs.",
    "Common techniques: state the role and goal clearly; give background the model cannot guess; show one or more examples of the desired output (few-shot); specify the format, such as a table or JSON; break a big task into steps; ask the model to reason step by step before answering; and tell it what to do rather than only what to avoid. For applications, developers also use system prompts that set persistent behaviour, and templates that fill in user data.",
    "Good prompting is iterative: try, look at failures, adjust, and test on several examples rather than one. Teams increasingly treat prompts like code, versioning them and running evaluation sets to see whether a change really helps. Many practitioners now speak of 'context engineering', managing everything placed in the model's window: instructions, retrieved documents, tool results and history.",
    "As models improve at following instructions, some old tricks matter less, and the main skill becomes communicating intent and constraints clearly. Prompts are also a security surface: untrusted text in a prompt can try to hijack the model, called prompt injection."
  ],
  steps: ["State the task, audience and desired output format.", "Add needed context and one or two examples.", "Ask for reasoning or a plan for complex problems.", "Test on varied inputs, find failures, refine the wording."],
  whyItMatters: "It is the cheapest way to improve a model's results and a practical entry point for anyone using AI tools.",
  limits: "It cannot give a model knowledge or skills it lacks, results can vary between runs and models, and a prompt that works on one model may not transfer.",
  misconceptions: ["Myth: There are magic phrases that always unlock better answers. Reality: clarity, context and examples help far more than tricks, and effects differ by model."],
  related: ["in-context-learning", "chain-of-thought", "instruction-tuning", "rag", "agents-tool-use", "red-teaming"], people: ["jason-wei", "riley-goodside"],
  sources: [{ t: "Anthropic Docs: Prompt engineering overview", u: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview", k: "official" }, { t: "OpenAI Docs: Prompt engineering guide", u: "https://developers.openai.com/api/docs/guides/prompt-engineering", k: "official" }],
  learnMore: [{ t: "Prompt Engineering Guide (DAIR.AI)", u: "https://www.promptingguide.ai/", k: "article" }, { t: "Lilian Weng: Prompt Engineering", u: "https://lilianweng.github.io/posts/2023-03-15-prompt-engineering/", k: "article" }, { t: "Hugging Face LLM Course", u: "https://huggingface.co/learn/llm-course", k: "course" }]
}
);
