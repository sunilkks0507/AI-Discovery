(globalThis.AI = globalThis.AI || {}); AI.concepts = AI.concepts || [];
AI.concepts.push(
{
  id: "rag", name: "Retrieval-Augmented Generation (RAG)", group: "Reasoning & Agents", level: 2, era: "generative", year: 2020, viz: "rag", checked: "2026-12",
  eli5: "Before answering, the AI looks up relevant pages in a library of documents, then writes its answer using what it found.",
  analogy: "An open-book exam. Instead of relying only on memory, the student quickly finds the right pages in the textbook, reads them, then writes the answer with the passages in front of them.",
  explain: [
    "A language model's knowledge is frozen at training time and mixed into its weights, so it may lack recent facts, private company documents, or exact details. Retrieval-augmented generation, named in a 2020 paper by Patrick Lewis and colleagues at Facebook AI Research, connects a generator to a retriever that fetches relevant text at question time.",
    "A typical pipeline first prepares a knowledge base: documents are split into chunks, each chunk is turned into an embedding vector, and the vectors are stored in a vector database. When a question arrives, it is embedded too, and the most similar chunks are retrieved. These chunks are placed into the prompt with the question, and the model answers using them, ideally citing which passage it used.",
    "RAG helps because updating knowledge is just updating the document store, no retraining; answers can include citations to check; and private data stays outside the model. Production systems often add keyword search combined with vector search, re-ranking of results, query rewriting, and agents that decide when to search again.",
    "Quality depends on the weakest link: if retrieval misses the right passage, the model may guess or hallucinate; if retrieved text is wrong or malicious, it can mislead the answer or inject instructions. Evaluating retrieval and answers separately is good practice."
  ],
  steps: ["Split documents into chunks and embed them into a vector index.", "Embed the user's question.", "Retrieve the most similar chunks (optionally re-rank them).", "Put them in the prompt and let the model answer, citing sources."],
  whyItMatters: "It is the most common way to ground assistants in current, private or verifiable information.",
  limits: "It cannot fix poor retrieval, can still hallucinate or misread passages, and long retrieved text raises cost and may distract the model.",
  misconceptions: ["Myth: RAG eliminates hallucinations. Reality: it reduces them when retrieval is good, but errors remain."],
  related: ["vector-databases", "embeddings-semantic", "hallucination", "long-context", "agents-tool-use", "fine-tuning"], people: ["patrick-lewis", "douwe-kiela", "sebastian-riedel"],
  sources: [{ t: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks", u: "https://arxiv.org/abs/2005.11401", k: "paper" }, { t: "Retrieval-augmented generation, Wikipedia", u: "https://en.wikipedia.org/wiki/Retrieval-augmented_generation", k: "wiki" }],
  learnMore: [{ t: "Hugging Face LLM Course", u: "https://huggingface.co/learn/llm-course", k: "course" }, { t: "Anthropic: Introducing Contextual Retrieval", u: "https://www.anthropic.com/news/contextual-retrieval", k: "official" }]
},
{
  id: "vector-databases", name: "Vector Databases", group: "Hardware & Data", level: 2, era: "generative", year: 2019, checked: "2026-12",
  eli5: "A vector database stores things as lists of numbers that capture meaning, so you can search by what something means rather than exact words.",
  analogy: "A library shelved by meaning instead of by title. Ask for 'sad songs about the sea' and you are led to the right corner, even if no book has those exact words.",
  explain: [
    "An embedding model turns text, images or audio into a vector, a list of hundreds or thousands of numbers, such that similar meanings sit close together. A vector database stores millions or billions of these vectors and finds the nearest ones to a query vector, usually by cosine similarity or dot product.",
    "Checking every vector is too slow at scale, so these systems use approximate nearest-neighbour (ANN) indexes. A popular one is HNSW (hierarchical navigable small world graphs, Malkov and Yashunin), which builds layered graphs for fast hops toward a target; others group vectors into clusters (IVF) or compress them (product quantization). The trade-off is a small chance of missing the exact best match in exchange for huge speed gains. Libraries such as FAISS from Meta, and databases such as Pinecone, Weaviate, Milvus, Qdrant, Chroma, and extensions like pgvector for PostgreSQL, offer this.",
    "Vector search powers semantic search, recommendation, duplicate detection and, especially, RAG. Real systems usually add metadata filters (for example, 'only documents from 2024') and combine vector search with traditional keyword search for better results.",
    "The vectors are only as good as the embedding model, and changing the model means re-embedding everything."
  ],
  steps: ["Embed each item into a vector.", "Build an ANN index over the vectors.", "Embed a query and find nearest neighbours.", "Filter or re-rank and return the matching items."],
  whyItMatters: "It gives AI applications a fast, meaning-aware memory, essential for retrieval and recommendations.",
  limits: "Approximate results, embedding quality and domain mismatch matter; exact terms like product codes are better served by keyword search.",
  misconceptions: ["Myth: A vector database understands the content. Reality: it just compares numbers; the understanding comes from the embedding model."],
  related: ["embeddings-semantic", "rag", "word-embeddings", "dimensionality-reduction"], people: ["jeff-johnson", "yury-malkov"],
  sources: [{ t: "Efficient and robust approximate nearest neighbor search using HNSW", u: "https://arxiv.org/abs/1603.09320", k: "paper" }, { t: "Vector database, Wikipedia", u: "https://en.wikipedia.org/wiki/Vector_database", k: "wiki" }],
  learnMore: [{ t: "FAISS (Meta) on GitHub", u: "https://github.com/facebookresearch/faiss", k: "official" }, { t: "Hugging Face LLM Course", u: "https://huggingface.co/learn/llm-course", k: "course" }]
},
{
  id: "embeddings-semantic", name: "Semantic Embeddings", group: "Language", level: 2, era: "deep", year: 2013, viz: "embeddings", checked: "2026-12",
  eli5: "An embedding turns a word, sentence or picture into a point on a giant map, where things with similar meaning land close together.",
  analogy: "Think of a map where 'cat' and 'kitten' are neighbours, 'dog' is nearby, and 'tax form' is across the ocean. Embeddings give every idea a location, so closeness means similarity.",
  explain: [
    "Computers need numbers. Word embeddings such as word2vec (Mikolov et al., 2013) learned a vector for each word from the contexts it appears in. Surprisingly, directions in this space captured relationships: the famous example is that king minus man plus woman lands near queen, though such analogies are less perfect than often claimed.",
    "Modern embeddings handle whole sentences and passages. Models such as Sentence-BERT (2019) and later embedding models trained with contrastive learning pull together texts with the same meaning and push apart unrelated ones. The same idea underlies CLIP, which places images and captions in one shared space.",
    "Embeddings enable semantic search, clustering, recommendations, duplicate detection, classification with little data, and retrieval for RAG. Similarity is typically measured by the angle between vectors (cosine similarity).",
    "Be aware: embeddings can encode social biases from their training data, they compress meaning, so fine distinctions such as negation may blur, and they depend on the domain and language the model was trained on. The numbers themselves are not directly human-readable; dimensionality-reduction tools like t-SNE or UMAP are used to draw them in 2D."
  ],
  steps: ["Feed text (or an image) into an embedding model.", "Receive a vector of hundreds or thousands of numbers.", "Compare vectors by cosine similarity.", "Use nearest neighbours for search, grouping or retrieval."],
  whyItMatters: "They are how AI systems represent meaning numerically, underpinning search, recommendation and retrieval.",
  limits: "Embeddings reflect training biases, miss subtle distinctions, and are not comparable across different embedding models.",
  misconceptions: ["Myth: The dimensions each mean something, like 'royalty'. Reality: individual dimensions are usually not human-interpretable; meaning is in the geometry."],
  related: ["word-embeddings", "vector-databases", "rag", "clip", "dimensionality-reduction"], people: ["tomas-mikolov", "jeffrey-pennington", "nils-reimers"],
  sources: [{ t: "Efficient Estimation of Word Representations in Vector Space (word2vec)", u: "https://arxiv.org/abs/1301.3781", k: "paper" }, { t: "Sentence-BERT", u: "https://arxiv.org/abs/1908.10084", k: "paper" }],
  learnMore: [{ t: "The Illustrated Word2vec (Jay Alammar)", u: "https://jalammar.github.io/illustrated-word2vec/", k: "article" }, { t: "Stanford CS224n", u: "https://web.stanford.edu/class/cs224n/", k: "course" }]
},
{
  id: "agents-tool-use", name: "AI Agents and Tool Use", group: "Reasoning & Agents", level: 2, era: "agentic", year: 2022, viz: "agent-loop", checked: "2026-12",
  eli5: "An AI agent does not just chat; it makes a plan, uses tools like a browser or calculator, checks the result, and keeps going until the job is done.",
  analogy: "A chatbot is like a friend who gives advice over the phone. An agent is like an assistant who actually goes and does it: searches, books, writes the file, checks the result, and tries again if it fails.",
  explain: [
    "An agent wraps a language model in a loop: observe the situation, decide what to do next, act through a tool, look at the result, repeat. Tools might be a web search, a code interpreter, a database, an email API or even a mouse and keyboard. The model's text output is parsed into actions; results are fed back as new input.",
    "The ReAct paper (Yao et al., 2022) popularised interleaving 'reasoning' text with actions, and Toolformer (Schick et al., 2023) showed models could learn when to call tools. Through 2024 and 2025, labs trained models specifically for tool use and long multi-step tasks, and frameworks and protocols such as MCP standardised how tools plug in. Coding agents, research agents and browser agents are the best-known categories.",
    "Agents add memory (notes, retrieved context), planning (breaking a goal into steps) and sometimes multiple cooperating models. Autonomy is a spectrum: some require approval for each action, others run for long periods.",
    "Because every step can go wrong and errors compound, agents are harder to make reliable than single answers. They also raise safety concerns: granting write access, spending money or reading untrusted web pages creates risks such as prompt injection. Good practice is limited permissions, sandboxing, logging and human checkpoints for consequential actions."
  ],
  steps: ["Receive a goal.", "Decide the next action (think, then call a tool).", "Run the tool and read its result.", "Update the plan, repeat, then give the final answer."],
  whyItMatters: "It moves AI from answering questions to completing multi-step work, the focus of 2024-2026 product development.",
  limits: "Reliability drops over long chains, costs add up, and tool access creates security and misuse risks.",
  misconceptions: ["Myth: An agent is a new kind of AI. Reality: it is usually a language model in a loop with tools and instructions."],
  related: ["function-calling", "mcp-model-context-protocol", "computer-use", "reasoning-models", "ai-evaluation-agents", "ai-coding-assistants"], people: ["shunyu-yao", "timo-schick", "andrew-ng"],
  sources: [{ t: "ReAct: Synergizing Reasoning and Acting in Language Models", u: "https://arxiv.org/abs/2210.03629", k: "paper" }, { t: "Toolformer", u: "https://arxiv.org/abs/2302.04761", k: "paper" }, { t: "Anthropic: Building effective agents", u: "https://www.anthropic.com/engineering/building-effective-agents", k: "official" }],
  learnMore: [{ t: "Lilian Weng: LLM Powered Autonomous Agents", u: "https://lilianweng.github.io/posts/2023-06-23-agent/", k: "article" }, { t: "Hugging Face Agents Course", u: "https://huggingface.co/learn/agents-course", k: "course" }]
},
{
  id: "function-calling", name: "Function Calling (Tool Calling)", group: "Reasoning & Agents", level: 2, era: "generative", year: 2023, checked: "2026-12",
  eli5: "Function calling lets an AI ask a program to do something, such as 'get the weather in Paris', and then use the answer in its reply.",
  analogy: "The model is a manager who cannot touch the filing cabinet, but can hand a clearly filled-in request slip to a clerk. The clerk does the lookup and returns the result, and the manager writes it up.",
  explain: [
    "A language model produces text, but applications need it to trigger real operations. With function calling, a developer describes the available tools to the model: each has a name, a plain-language description and a schema (usually JSON) of its parameters. When appropriate, the model replies not with prose but with a structured request, such as a tool name and its arguments.",
    "The application, not the model, executes that call, perhaps hitting a weather API or database, and sends the result back into the conversation. The model then continues, either using the result to answer or calling another tool. OpenAI introduced this for its API in mid-2023, and other providers, such as Anthropic, offer comparable 'tool use' features.",
    "Models are trained on examples of when and how to call tools, so descriptions matter: a clear name and purpose help the model choose correctly. Structured-output features and constrained decoding can enforce valid JSON.",
    "Security points: the model may be tricked by untrusted text into calling a tool inappropriately, so applications should validate arguments, limit permissions and confirm risky actions. Function calling is the building block beneath agents and standards like MCP."
  ],
  steps: ["Describe tools with names, descriptions and parameter schemas.", "The model decides to emit a structured call.", "Your code validates and runs it.", "Return the result to the model, which writes the final response."],
  whyItMatters: "It connects fluent language to live data and real actions in a controllable way.",
  limits: "The model can choose the wrong tool or invent arguments, and results depend on how clearly tools are described.",
  misconceptions: ["Myth: The model runs the code itself. Reality: it only requests a call; your application runs it."],
  related: ["agents-tool-use", "mcp-model-context-protocol", "prompt-engineering", "computer-use", "rag"], people: ["timo-schick", "shunyu-yao"],
  sources: [{ t: "OpenAI: Function calling and other API updates (June 2023)", u: "https://openai.com/index/function-calling-and-other-api-updates", k: "official" }, { t: "OpenAI Docs: Function calling", u: "https://platform.openai.com/docs/guides/function-calling", k: "official", unverified: true }, { t: "Anthropic Docs: Tool use with Claude", u: "https://docs.anthropic.com/en/docs/build-with-claude/tool-use", k: "official", unverified: true }, { t: "Toolformer", u: "https://arxiv.org/abs/2302.04761", k: "paper" }],
  learnMore: [{ t: "Hugging Face Agents Course", u: "https://huggingface.co/learn/agents-course", k: "course" }, { t: "Lilian Weng: LLM Powered Autonomous Agents", u: "https://lilianweng.github.io/posts/2023-06-23-agent/", k: "article" }]
},
{
  id: "mcp-model-context-protocol", name: "Model Context Protocol (MCP)", group: "Reasoning & Agents", level: 2, era: "agentic", year: 2024, checked: "2026-12",
  eli5: "MCP is like a universal plug for AI: one standard way to connect assistants to apps, files and tools, instead of building a custom cable for every pair.",
  analogy: "Before USB, every device had its own charger and cable. MCP aims to be the USB port for AI tools: build a connector once and many assistants can use it.",
  explain: [
    "By 2024, every AI assistant needed integrations with calendars, code repositories, databases and drives, and every tool vendor had to build separate connectors for each assistant. In November 2024, Anthropic released the Model Context Protocol as an open standard to cut this N-by-M problem down to N plus M.",
    "MCP uses a client-server design. An application hosting the model (such as a chat app or coding editor) runs an MCP client; each tool or data source is exposed by an MCP server. Servers can offer tools the model may call, resources it may read (files, records), and prompt templates. Messages use JSON-RPC and can run locally or over the network. There are official SDKs in several languages and a growing catalogue of servers for popular services.",
    "Adoption spread through 2025, with other major AI labs and developer tools announcing support, making it a de facto standard for connecting agents to tools, though the specification keeps evolving (for example in how remote servers handle authentication). Check the official specification for current details.",
    "Because an MCP server can access real data and take actions, security matters: tool descriptions and returned content can carry prompt injection, servers may be malicious or overly permissive, and users should review permissions. Standards help with consistency but do not remove those risks."
  ],
  steps: ["A developer wraps a service as an MCP server exposing tools and resources.", "An AI app (MCP client) connects and discovers what is available.", "The model requests a tool call, and the client forwards it with user approval as needed.", "The server returns results to the model."],
  whyItMatters: "A shared standard makes it far easier to give AI assistants safe, reusable access to the tools and data people already use.",
  limits: "Security and trust are open challenges; a standard connection does not make a tool trustworthy, and too many tools can confuse a model.",
  misconceptions: ["Myth: MCP is an AI model or an Anthropic-only product. Reality: it is an open protocol that many vendors support."],
  related: ["function-calling", "agents-tool-use", "computer-use", "rag", "ai-regulation"], people: ["david-soria-parra", "justin-spahr-summers"],
  sources: [{ t: "Model Context Protocol: official site and specification", u: "https://modelcontextprotocol.io/", k: "official", unverified: true }, { t: "Anthropic: Introducing the Model Context Protocol", u: "https://www.anthropic.com/news/model-context-protocol", k: "official" }],
  learnMore: [{ t: "MCP documentation: Introduction", u: "https://modelcontextprotocol.io/introduction", k: "official" }, { t: "Hugging Face Agents Course", u: "https://huggingface.co/learn/agents-course", k: "course" }],
  confidence: "medium"
},
{
  id: "computer-use", name: "Computer Use", group: "Reasoning & Agents", level: 2, era: "agentic", year: 2024, checked: "2026-12",
  eli5: "Computer-use AI looks at the screen, moves the mouse and types on the keyboard like a person, so it can operate ordinary apps and websites.",
  analogy: "Instead of asking a developer to build a special door into each program, you let the assistant sit at the desk and use the same screen, mouse and keyboard you do.",
  explain: [
    "Most software has no AI-friendly interface, but all of it has a screen. A computer-use agent takes screenshots, interprets what it sees using a vision-capable model, then outputs actions such as 'move the pointer to these coordinates and click' or 'type this text'. The action is carried out in a virtual machine or browser, a new screenshot is taken, and the loop continues.",
    "Anthropic released computer use as a public beta with an upgraded Claude 3.5 Sonnet in October 2024, and OpenAI introduced its Operator browser agent in early 2025; Google and others have similar efforts. Benchmarks such as OSWorld and WebArena test whether agents can complete real tasks across apps; reported success rates rose quickly through 2025 but remained below human reliability on many tasks.",
    "Strengths: it works with legacy tools and any website, with no custom integration. Weaknesses: it is slower and more error-prone than a direct API, struggles with fine details, pop-ups and unusual interfaces, and can be costly because it processes many images.",
    "Safety is central. A screen-reading agent can encounter malicious instructions hidden in web pages (prompt injection), and can take consequential actions like sending messages or buying things. Providers recommend sandboxed environments, limited access to sensitive accounts, and human confirmation for important steps."
  ],
  steps: ["Capture a screenshot of the current screen.", "The model interprets it and chooses an action (click, type, scroll).", "A harness performs the action in a sandbox.", "Take a new screenshot and repeat until the goal is reached."],
  whyItMatters: "It lets AI work through any interface people use, widening what agents can automate, while raising new security questions.",
  limits: "Still slower and less reliable than people on many tasks, vulnerable to injection, and needs sandboxing and oversight.",
  misconceptions: ["Myth: The AI has full control of your computer by default. Reality: it acts only in the environment and permissions a developer or user grants."],
  related: ["agents-tool-use", "multimodal-models", "mcp-model-context-protocol", "ai-evaluation-agents", "red-teaming"], people: ["dario-amodei", "shunyu-yao"],
  sources: [{ t: "Anthropic: Introducing computer use, a new Claude 3.5 Sonnet, and Claude 3.5 Haiku", u: "https://www.anthropic.com/news/3-5-models-and-computer-use", k: "official" }, { t: "OSWorld: Benchmarking Multimodal Agents for Open-Ended Tasks in Real Computer Environments", u: "https://arxiv.org/abs/2404.07972", k: "paper" }, { t: "WebArena", u: "https://arxiv.org/abs/2307.13854", k: "paper" }],
  learnMore: [{ t: "Anthropic Docs: Computer use tool", u: "https://docs.anthropic.com/en/docs/agents-and-tools/computer-use", k: "official" }],
  confidence: "medium"
},
{
  id: "reasoning-models", name: "Reasoning Models", group: "Reasoning & Agents", level: 2, era: "agentic", year: 2024, checked: "2026-12",
  eli5: "Reasoning models are AIs trained to think for a while before answering, working through problems step by step in a hidden or visible scratchpad.",
  analogy: "A quick-answer student blurts the first thing that comes to mind. A reasoning model is the student who takes a few minutes with scratch paper, tries an approach, notices a mistake, and corrects it before handing in the answer.",
  explain: [
    "Chain-of-thought prompting showed that writing out steps helps. Reasoning models take this further: they are trained, using reinforcement learning, to produce long internal chains of thought before the final answer. OpenAI's o1 (preview in September 2024) was the first widely noticed example, reporting big gains on competition maths, science and coding questions, and it was followed by systems from Google, Anthropic, DeepSeek, Alibaba and others.",
    "The key training idea is rewarding the model when its final answer is verifiably correct, as with math problems with known answers or code that passes tests. DeepSeek-R1 (January 2025, open weights) published a detailed recipe showing reasoning behaviours such as checking work, backtracking and trying alternatives can emerge from this kind of reinforcement learning. Companies differ in whether they show the raw reasoning to users; some show summaries.",
    "These models are best at tasks with checkable answers: mathematics, programming, logic puzzles and multi-step planning. They tend to cost more and respond slower because they generate many 'thinking' tokens, so products often let users or developers set how much effort to spend.",
    "Open questions: how faithfully the visible reasoning reflects the true computation, how well skills transfer to messy open-ended problems, and how reliably they avoid overthinking simple questions."
  ],
  steps: ["Receive the problem.", "Generate a long internal chain of thought, exploring and checking.", "Arrive at a final answer.", "During training, reward chains that lead to verified-correct answers."],
  whyItMatters: "It opened a new axis of progress: spending more computation at answer time, and gave big jumps in maths, science and coding ability.",
  limits: "Higher cost and latency, strength concentrated where answers are verifiable, and visible reasoning may not be a faithful explanation.",
  misconceptions: ["Myth: Reasoning models 'think' like humans. Reality: they generate extended text that improves answers; whether that equals human-like reasoning is debated."],
  related: ["chain-of-thought", "test-time-compute", "reinforcement-learning", "scaling-laws", "ai-evaluation-agents"], people: ["jason-wei", "ilya-sutskever", "noam-brown"],
  sources: [{ t: "OpenAI: Learning to reason with LLMs", u: "https://openai.com/index/learning-to-reason-with-llms/", k: "official" }, { t: "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning", u: "https://arxiv.org/abs/2501.12948", k: "paper" }],
  learnMore: [{ t: "Stanford CS336: Language Modeling from Scratch", u: "https://stanford-cs336.github.io/spring2025/", k: "course" }, { t: "Stanford AI Index Report", u: "https://aiindex.stanford.edu/report/", k: "data" }],
  confidence: "medium"
},
{
  id: "test-time-compute", name: "Test-Time Compute", group: "Reasoning & Agents", level: 3, era: "agentic", year: 2024, checked: "2026-12",
  eli5: "Instead of only making a model bigger, you can let it spend more effort on each question, like thinking longer, and get better answers.",
  analogy: "Two ways to do better on an exam: study for years (training) or take more time and double-check on each question (test-time compute). Modern AI is learning to do both.",
  explain: [
    "Traditionally, almost all the computing went into training; answering was quick and cheap. Test-time (or inference-time) compute means spending extra computation while answering. Ways to do this include generating a longer chain of thought, sampling many candidate answers and choosing the best (via majority vote or a verifier), searching through possible solution steps, and iterating with self-revision.",
    "A 2024 study by Snell and colleagues at Google DeepMind and UC Berkeley found that, for some problem types, using extra inference compute optimally could be more effective than making the model many times larger, with gains depending on how hard the question is. OpenAI's o1 reported accuracy that rose with both more reinforcement-learning training and more thinking time at inference.",
    "Earlier hints came from game-playing: AlphaGo and poker systems got stronger when allowed to search longer before moving. Reasoning models bring a language version of that.",
    "The trade-offs are cost and speed: longer thinking means slower, pricier responses, so products make effort adjustable. It works best where results can be verified; for open-ended tasks, knowing when an answer is good is harder. It also changes hardware and energy planning, as inference demand grows."
  ],
  steps: ["Receive a question.", "Generate extended reasoning or multiple candidate solutions.", "Use a verifier, voting or search to pick the best path.", "Return the final answer; allow more or less effort depending on difficulty."],
  whyItMatters: "It adds a second dial to AI capability: besides training bigger models, you can give them more time to think.",
  limits: "Gains plateau, depend on verifiability and problem difficulty, and make each query more expensive.",
  misconceptions: ["Myth: More thinking time always helps. Reality: on easy questions it adds cost without benefit, and long chains can introduce errors."],
  related: ["reasoning-models", "chain-of-thought", "scaling-laws", "alphago-mcts", "data-centers-energy"], people: ["noam-brown", "charlie-snell"],
  sources: [{ t: "Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters", u: "https://arxiv.org/abs/2408.03314", k: "paper" }, { t: "OpenAI: Learning to reason with LLMs", u: "https://openai.com/index/learning-to-reason-with-llms/", k: "official" }],
  learnMore: [{ t: "Lilian Weng: Why We Think", u: "https://lilianweng.github.io/posts/2025-05-01-thinking/", k: "article" }],
  confidence: "medium"
},
{
  id: "multimodal-models", name: "Multimodal Models", group: "Vision & Media", level: 2, era: "generative", year: 2023, confidence: "medium",
  eli5: "Multimodal AI can handle several kinds of input, such as text, pictures, sound and video, in one conversation.",
  analogy: "A person can read a menu, look at a photo of the dish and listen to the waiter at the same time. A multimodal model combines these senses rather than using a separate expert for each.",
  explain: [
    "A modality is a kind of data: text, images, audio, video, code. Early AI systems handled one at a time. Multimodal models combine them: you can upload a chart and ask for an explanation, show a photo of a fridge and ask for recipes, or speak and hear a reply.",
    "A common design converts each modality into tokens or embeddings that share one Transformer. Images are cut into patches (as in the Vision Transformer) and encoded; audio is converted into frames. Some approaches connect a separate vision encoder to a language model with a small adapter (Flamingo, LLaVA); others train a single model on mixed data from the start. CLIP-style contrastive training linked pictures and captions, while GPT-4 (2023) was among the first widely used chatbots to accept image input, followed by Gemini, Claude and open models with vision.",
    "Some systems can also output more than text: images, speech with natural intonation in real time, or video. This blurs the old boundary between language, vision and speech research.",
    "Limits: models may misread fine print, count objects poorly, misjudge spatial relations and hallucinate details in images. Evaluation benchmarks help, but real-world robustness is still improving."
  ],
  steps: ["Encode each input type (image patches, audio frames, text tokens) into a common representation.", "Process them together in one Transformer.", "Generate text, or other modalities, as output.", "Optionally call tools or other models for images or speech."],
  whyItMatters: "It lets AI deal with the world as people experience it, enabling accessibility tools, document and chart understanding, and richer assistants.",
  limits: "Visual hallucination, weak spatial and counting skills, and bias from training data remain.",
  misconceptions: ["Myth: A multimodal model 'sees' like a human. Reality: it processes pixel patterns into numbers, and can fail in ways people would not."],
  related: ["vision-transformers", "clip", "text-to-image", "speech-recognition-synthesis", "computer-use"], people: ["alec-radford", "jean-baptiste-alayrac", "demis-hassabis"],
  sources: [{ t: "Flamingo: a Visual Language Model for Few-Shot Learning", u: "https://arxiv.org/abs/2204.14198", k: "paper" }, { t: "GPT-4 Technical Report", u: "https://arxiv.org/abs/2303.08774", k: "paper", unverified: true }],
  learnMore: [{ t: "Hugging Face: Vision language models explained", u: "https://huggingface.co/blog/vlms", k: "article" }, { t: "Stanford CS231n", u: "https://cs231n.stanford.edu/", k: "course" }]
},
{
  id: "vision-transformers", name: "Vision Transformers (ViT)", group: "Vision & Media", level: 3, era: "transformer", year: 2020, checked: "2026-12",
  eli5: "Vision Transformers cut a picture into little square tiles and read them like words in a sentence.",
  analogy: "Imagine tearing a photo into a jigsaw of 16-by-16 pixel pieces, laying them in a row, and letting each piece look at every other piece to understand the whole scene.",
  explain: [
    "For years, convolutional neural networks (CNNs) dominated computer vision. In 2020, Alexey Dosovitskiy and colleagues at Google showed in 'An Image is Worth 16x16 Words' that a nearly standard Transformer could classify images when the image is split into fixed-size patches, each flattened and linearly projected into an embedding, with position embeddings added.",
    "A key finding: with modest data, CNNs still win because they have built-in assumptions about images (nearby pixels matter, patterns repeat). But with very large pretraining datasets, the Transformer matched or surpassed leading CNNs, and could be cheaper to train at that scale. It learns those spatial rules rather than having them hard-wired.",
    "ViT unified vision with language under one architecture, which made multimodal models easier: images become token sequences just like text. Variants such as Swin Transformer, DeiT (data-efficient training) and masked autoencoders improved efficiency and self-supervised learning. ViTs are also the encoders in CLIP, many image generators and robotics models.",
    "They are now common alongside CNNs; the best choice depends on data size, compute and task."
  ],
  steps: ["Split the image into patches (for example 16x16 pixels).", "Flatten and project each patch into an embedding; add position information.", "Run the sequence through Transformer layers.", "Use the output for classification or as features for other tasks."],
  whyItMatters: "It showed that one architecture can serve language and vision, accelerating multimodal AI.",
  limits: "Data-hungry without large pretraining, and attention over many patches is costly for high-resolution images.",
  misconceptions: ["Myth: Transformers replaced CNNs everywhere. Reality: CNNs remain strong for small data and efficiency, and hybrids are common."],
  related: ["transformer", "cnn", "clip", "multimodal-models", "diffusion-models"], people: ["alexey-dosovitskiy", "lucas-beyer", "neil-houlsby"],
  sources: [{ t: "An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale", u: "https://arxiv.org/abs/2010.11929", k: "paper" }],
  learnMore: [{ t: "Stanford CS231n", u: "https://cs231n.stanford.edu/", k: "course" }, { t: "Hugging Face: Vision Transformer docs", u: "https://huggingface.co/docs/transformers/model_doc/vit", k: "official" }]
},
{
  id: "clip", name: "CLIP", group: "Vision & Media", level: 2, era: "transformer", year: 2021, checked: "2026-12",
  eli5: "CLIP learned to match pictures with their captions, so it can tell which description best fits any image, even for things nobody labelled for it.",
  analogy: "Imagine learning from a huge scrapbook where every photo has a caption. After millions of pages you can look at a new photo and pick the best caption from a list, even for objects you were never formally taught.",
  explain: [
    "CLIP (Contrastive Language-Image Pre-training), from OpenAI in 2021 (Radford and colleagues), trains two encoders at once: one for images and one for text. From a dataset of about 400 million image-text pairs collected from the internet, the training pulls the embedding of each image close to its true caption's embedding and pushes it away from other captions in the batch. This is contrastive learning.",
    "The result is a shared space where pictures and words can be compared directly. To classify an image into new categories, you simply write the category names as text ('a photo of a dog', 'a photo of a cat'), embed them, and pick the closest. This 'zero-shot' ability matched supervised ImageNet models without using ImageNet's labels, and held up better under unusual image styles.",
    "CLIP-like encoders became building blocks: guiding text-to-image systems (DALL-E 2 used CLIP embeddings; Stable Diffusion used a CLIP text encoder), powering image search, content filtering and the vision parts of multimodal models. Open reproductions such as OpenCLIP and the LAION datasets made it widely available.",
    "Known issues: CLIP absorbs biases from internet captions, struggles with counting and fine spatial relations, and can be fooled by text written on objects (typographic attacks)."
  ],
  steps: ["Collect many image-caption pairs.", "Encode images and captions into vectors.", "Train so matching pairs are closest, mismatched ones far apart.", "Use text prompts to classify or search images."],
  whyItMatters: "It linked vision and language at scale and enabled flexible, label-free image understanding and generation.",
  limits: "Bias from web data, weak counting and spatial reasoning, and sensitivity to prompt wording.",
  misconceptions: ["Myth: CLIP generates images. Reality: it scores image-text matches; other models use it as a guide."],
  related: ["multimodal-models", "text-to-image", "embeddings-semantic", "vision-transformers", "diffusion-models"], people: ["alec-radford", "jong-wook-kim", "ilya-sutskever"],
  sources: [{ t: "Learning Transferable Visual Models From Natural Language Supervision (CLIP)", u: "https://arxiv.org/abs/2103.00020", k: "paper" }, { t: "OpenAI: CLIP", u: "https://openai.com/index/clip/", k: "official", unverified: true }],
  learnMore: [{ t: "Hugging Face: CLIP docs", u: "https://huggingface.co/docs/transformers/model_doc/clip", k: "official" }, { t: "Stanford CS231n", u: "https://cs231n.stanford.edu/", k: "course" }]
},
{
  id: "diffusion-models", name: "Diffusion Models", group: "Vision & Media", level: 2, era: "generative", year: 2020, viz: "diffusion", checked: "2026-12",
  eli5: "A diffusion model learns to turn random static into a picture by removing a little noise at a time.",
  analogy: "Imagine watching ink dissolve in water, then playing the film backwards. A diffusion model learns the backwards film: how to go from muddy noise to a clear image, one tiny step at a time.",
  explain: [
    "Training has two parts. In the forward process, real images are gradually ruined by adding a little random noise over many steps until only static remains. A neural network is then trained to undo one step: given a noisy image (and how noisy it is), predict the noise so it can be subtracted. This idea came from Sohl-Dickstein and colleagues (2015) and became practical with Ho, Jain and Abbeel's DDPM (2020).",
    "To generate, you start from pure random noise and run the learned denoiser repeatedly, each step revealing a bit more structure: first rough shapes and colours, then details. Because each run starts from different noise, you get different images.",
    "To control the result with text, the denoiser also receives a text embedding (for example from CLIP or a language model), and a trick called classifier-free guidance strengthens how closely the image follows the prompt. Latent diffusion (Rombach et al., 2022), the basis of Stable Diffusion, does the denoising in a compressed latent space, which made high-quality generation affordable on consumer GPUs.",
    "Diffusion beat GANs on image quality and training stability, and extended to audio, video, 3D, proteins and robot actions. Drawbacks: many sampling steps make it slower than one-shot methods, though distillation and better samplers cut the number of steps. Questions about training data, copyright and misuse accompany it."
  ],
  steps: ["Take a real image and add noise in many steps (training data).", "Train a network to predict and remove the noise at each step.", "To generate, start from random noise plus a text prompt.", "Repeatedly denoise until a clean image appears."],
  whyItMatters: "It is the engine behind most modern AI image and video generators.",
  limits: "Slower sampling, trouble with text in images, counting and anatomy at times, plus copyright, consent and deepfake concerns.",
  misconceptions: ["Myth: It stitches together pieces of existing pictures. Reality: it generates new pixels from noise using learned patterns, although it can sometimes reproduce training images."],
  related: ["text-to-image", "text-to-video", "gans", "clip", "autoencoders", "world-models"], people: ["jonathan-ho", "pieter-abbeel", "jascha-sohl-dickstein", "robin-rombach", "yang-song"],
  sources: [{ t: "Denoising Diffusion Probabilistic Models", u: "https://arxiv.org/abs/2006.11239", k: "paper" }, { t: "High-Resolution Image Synthesis with Latent Diffusion Models", u: "https://arxiv.org/abs/2112.10752", k: "paper" }, { t: "Deep Unsupervised Learning using Nonequilibrium Thermodynamics", u: "https://arxiv.org/abs/1503.03585", k: "paper" }],
  learnMore: [{ t: "Lilian Weng: What are Diffusion Models?", u: "https://lilianweng.github.io/posts/2021-07-11-diffusion-models/", k: "article" }, { t: "The Illustrated Stable Diffusion (Jay Alammar)", u: "https://jalammar.github.io/illustrated-stable-diffusion/", k: "article" }, { t: "Hugging Face Diffusion Models Course", u: "https://huggingface.co/learn/diffusion-course", k: "course" }]
}
);
