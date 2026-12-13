(globalThis.AI = globalThis.AI || {}); AI.concepts = AI.concepts || [];
AI.concepts.push(
{
  id: "text-to-image", name: "Text-to-Image Generation", group: "Vision & Media", level: 1, era: "generative", year: 2021, checked: "2026-12",
  eli5: "You type a description, such as 'a corgi astronaut on Mars', and the AI paints a picture to match.",
  analogy: "Like commissioning an artist by phone: you describe the scene in words and they sketch something new. The AI has studied millions of captioned pictures, so it knows what words tend to look like.",
  explain: [
    "Text-to-image systems turn a written prompt into a new picture. OpenAI's DALL-E (January 2021) used a Transformer to generate images token by token. The big step in quality came with diffusion models: DALL-E 2 and Google's Imagen in 2022, then Stable Diffusion (August 2022), whose weights were released openly, and Midjourney as a popular hosted service. Later systems integrated image generation directly into multimodal chat models.",
    "Under the hood, a text encoder (often CLIP or a language model such as T5) converts the prompt into embeddings. A diffusion model then starts from random noise and removes it step by step, steered by those embeddings, in a compressed latent space so it is efficient. 'Guidance' strength controls how literally it follows the prompt; the random seed controls which of many possible images appears.",
    "Creative controls grew quickly: negative prompts, inpainting (edit part of an image), image-to-image, ControlNet for pose and edges, and fine-tuning on your own style or subject with LoRA.",
    "The technology is contested. Artists and photographers have objected to training on their work without permission, and lawsuits and licensing deals are ongoing. Models can reproduce stereotypes, create convincing fakes, and still stumble on hands, text and precise layouts. Many providers add watermarking or provenance metadata such as C2PA, and filters against harmful content, with imperfect results."
  ],
  steps: ["Write a prompt describing the picture.", "A text encoder turns it into numbers.", "A diffusion model denoises random noise guided by those numbers.", "A decoder turns the latent result into the final pixels."],
  whyItMatters: "It put visual creation in reach of anyone and reshaped design, illustration and media, while raising copyright and authenticity questions.",
  limits: "Imperfect with text, counts, spatial layout and anatomy; reflects dataset bias; unresolved legal and ethical issues about training data.",
  misconceptions: ["Myth: It collages existing images. Reality: it generates from learned patterns, though memorisation of some training images has been documented."],
  related: ["diffusion-models", "clip", "gans", "multimodal-models", "text-to-video", "ai-regulation"], people: ["robin-rombach", "aditya-ramesh", "jonathan-ho"],
  sources: [{ t: "Zero-Shot Text-to-Image Generation (DALL-E)", u: "https://arxiv.org/abs/2102.12092", k: "paper" }, { t: "Hierarchical Text-Conditional Image Generation with CLIP Latents (DALL-E 2)", u: "https://arxiv.org/abs/2204.06125", k: "paper" }, { t: "High-Resolution Image Synthesis with Latent Diffusion Models", u: "https://arxiv.org/abs/2112.10752", k: "paper" }],
  learnMore: [{ t: "The Illustrated Stable Diffusion (Jay Alammar)", u: "https://jalammar.github.io/illustrated-stable-diffusion/", k: "article" }, { t: "Hugging Face Diffusion Models Course", u: "https://huggingface.co/learn/diffusion-course", k: "course" }]
},
{
  id: "text-to-video", name: "Text-to-Video Generation", group: "Vision & Media", level: 2, era: "agentic", year: 2022, checked: "2026-12",
  eli5: "You describe a scene in words and the AI makes a short video clip of it.",
  analogy: "If text-to-image is a painter, text-to-video is an animator who must also keep every frame consistent, so the same dog stays the same dog as it runs across the screen.",
  explain: [
    "Video is a stack of images over time, so a generator must produce good-looking frames and keep objects, lighting and motion consistent from one to the next. Early work such as Make-A-Video (Meta, 2022) and Imagen Video extended image diffusion models with time-aware layers.",
    "In February 2024, OpenAI showed Sora, describing models that work on 'spacetime patches', small chunks of video turned into tokens for a diffusion Transformer; it presented video generation as a way to simulate parts of the physical world, a claim researchers debate. Other notable systems include Runway's Gen series, Google DeepMind's Veo, Stability's video models, Kling, and open-weight models. By 2025, some systems also generated synchronised audio and could handle clips of several seconds up to around a minute or more, with improving realism.",
    "Training demands huge video datasets and compute, so generation is costly and often capped to short lengths and modest resolutions. Typical weaknesses include physics errors (objects passing through each other), inconsistent characters over time, hands, and difficulty following long, complex instructions.",
    "Consequences are large: new tools for filmmakers and advertisers, but also realistic deepfakes, misinformation and questions about training data and performers' rights. Responses include provenance labels, watermarking, platform policies and emerging laws on synthetic media."
  ],
  steps: ["Encode the prompt (and optionally a reference image) into embeddings.", "Start from noise in a compressed video space.", "Denoise across space and time so frames stay consistent.", "Decode to video, then upscale or add sound."],
  whyItMatters: "It extends generative AI from stills to moving images, affecting film, advertising, education and information trust.",
  limits: "Short clips, physics and continuity errors, high compute cost, and serious misuse risks.",
  misconceptions: ["Myth: A video model understands physics like a game engine. Reality: it imitates visual patterns, and breaks physical rules fairly often."],
  related: ["diffusion-models", "text-to-image", "world-models", "multimodal-models", "ai-regulation"], people: ["tim-brooks", "bill-peebles"],
  sources: [{ t: "OpenAI: Video generation models as world simulators", u: "https://openai.com/index/video-generation-models-as-world-simulators/", k: "official" }, { t: "Make-A-Video: Text-to-Video Generation without Text-Video Data", u: "https://arxiv.org/abs/2209.14792", k: "paper" }],
  learnMore: [{ t: "Lilian Weng: What are Diffusion Models?", u: "https://lilianweng.github.io/posts/2021-07-11-diffusion-models/", k: "article" }, { t: "Hugging Face Diffusion Models Course", u: "https://huggingface.co/learn/diffusion-course", k: "course" }],
  confidence: "medium"
},
{
  id: "speech-recognition-synthesis", name: "Speech Recognition and Synthesis", group: "Vision & Media", level: 2, era: "deep", year: 2016, checked: "2026-12",
  eli5: "Speech recognition turns spoken words into text, and speech synthesis turns text into a spoken voice. Together they let you talk to computers.",
  analogy: "A tireless stenographer who types whatever they hear, paired with an actor who can read any script aloud in a chosen voice.",
  explain: [
    "Speech recognition (ASR, automatic speech recognition) converts audio into text. For decades it used pipelines of hidden Markov models and hand-engineered features. Deep learning transformed it around 2010-2016 with neural acoustic models, then end-to-end systems such as Baidu's Deep Speech and CTC and attention-based models that map audio directly to characters.",
    "A landmark for open ASR was OpenAI's Whisper (2022), a Transformer trained on about 680,000 hours of multilingual audio collected from the web; it handles many languages, accents and noisy conditions reasonably well and was released openly. Systems are typically measured by word error rate.",
    "Speech synthesis (text-to-speech, TTS) went from robotic concatenation of recorded snippets to neural voices. DeepMind's WaveNet (2016) generated raw audio waveforms sample by sample with strikingly natural quality; later models such as Tacotron, and today's Transformer and diffusion-based systems, are faster, expressive and can imitate a voice from a short sample, called voice cloning.",
    "Recent assistants combine ASR, a language model and TTS, or use end-to-end audio models that listen and speak directly with low delay, picking up tone and interruptions. Benefits include accessibility, captioning and translation. Risks include voice-clone scams and impersonation, privacy concerns about recording, and weaker accuracy for under-represented languages and accents."
  ],
  steps: ["Recognition: convert audio to features and decode them into text with a neural model.", "A language model or assistant processes the text.", "Synthesis: a neural model turns text into audio features or a waveform.", "A vocoder produces the final sound."],
  whyItMatters: "Voice makes AI usable hands-free, supports accessibility and translation, and underpins call centres and assistants.",
  limits: "Errors with accents, noise, jargon and low-resource languages; cloned voices enable fraud; privacy issues.",
  misconceptions: ["Myth: Recognition systems understand what is said. Reality: ASR transcribes; understanding comes from the language model that processes the text."],
  related: ["hidden-markov-models", "recurrent-networks", "transformer", "multimodal-models", "ai-regulation"], people: ["alec-radford", "aaron-van-den-oord", "dario-amodei"],
  sources: [{ t: "Robust Speech Recognition via Large-Scale Weak Supervision (Whisper)", u: "https://arxiv.org/abs/2212.04356", k: "paper" }, { t: "WaveNet: A Generative Model for Raw Audio", u: "https://arxiv.org/abs/1609.03499", k: "paper" }],
  learnMore: [{ t: "Hugging Face Audio Course", u: "https://huggingface.co/learn/audio-course", k: "course" }, { t: "Speech recognition, Wikipedia", u: "https://en.wikipedia.org/wiki/Speech_recognition", k: "wiki" }]
},
{
  id: "alphago-mcts", name: "AlphaGo and Monte Carlo Tree Search", group: "Reasoning & Agents", level: 2, era: "deep", year: 2016, checked: "2026-12",
  eli5: "AlphaGo learned to play Go by combining neural-network intuition about good moves with a search that imagines many possible futures.",
  analogy: "A strong chess player glances at the board, senses which few moves look promising, then thinks ahead carefully only about those, instead of examining every move. AlphaGo does the same: intuition picks candidates, search checks them.",
  explain: [
    "Go has far too many positions for brute-force search of the sort used against chess champions. Monte Carlo tree search (MCTS) offered a way forward: grow a tree of possible futures, but spend effort mostly on promising branches, estimating a position's value by playing out many random-ish games. MCTS-based programs became strong amateurs in the 2000s, but not professional level.",
    "DeepMind's AlphaGo (Silver, Huang and colleagues, Nature 2016) added two neural networks: a policy network proposing likely moves and a value network estimating who is winning. They were first trained on human expert games, then improved by self-play reinforcement learning, and used to guide MCTS. In October 2015 it beat European champion Fan Hui, and in March 2016 it defeated Lee Sedol 4-1 in Seoul. Move 37 in game two, a surprising play, became a symbol of machine creativity.",
    "AlphaGo Zero (2017) learned from scratch through self-play with no human games, and AlphaZero generalised the method to chess and shogi. MuZero (2019-2020) learned its own model of the game's rules while planning.",
    "The lessons extend beyond games: pairing learned intuition with deliberate search is a pattern echoed in modern reasoning models and test-time compute. The caveat is that games have clear rules and a crisp win signal, unlike messy real-world problems."
  ],
  steps: ["A policy network suggests promising moves.", "Search simulates sequences of moves ahead (MCTS).", "A value network estimates how good resulting positions are.", "Play the most-visited move; learn from self-play results and repeat."],
  whyItMatters: "It was a landmark that many experts had expected to be a decade away, and it popularised deep reinforcement learning and learning-plus-search.",
  limits: "Needs a perfect simulator and clear reward, huge compute, and does not transfer automatically to open-ended real-world tasks.",
  misconceptions: ["Myth: AlphaGo just memorised human games. Reality: it began with human games but surpassed them through self-play, finding new strategies."],
  related: ["game-playing-minimax", "reinforcement-learning", "deep-rl", "search-heuristics", "test-time-compute", "world-models"], people: ["david-silver", "demis-hassabis", "aja-huang", "lee-sedol", "julian-schrittwieser"],
  sources: [{ t: "Mastering the game of Go with deep neural networks and tree search (Nature)", u: "https://doi.org/10.1038/nature16961", k: "paper" }, { t: "Mastering the game of Go without human knowledge (Nature)", u: "https://doi.org/10.1038/nature24270", k: "paper" }, { t: "Monte Carlo tree search, Wikipedia", u: "https://en.wikipedia.org/wiki/Monte_Carlo_tree_search", k: "wiki" }],
  learnMore: [{ t: "Google DeepMind: AlphaGo", u: "https://deepmind.google/research/breakthroughs/alphago/", k: "official" }, { t: "Mastering Chess and Shogi by Self-Play with a General Reinforcement Learning Algorithm (AlphaZero)", u: "https://arxiv.org/abs/1712.01815", k: "paper" }]
},
{
  id: "deep-rl", name: "Deep Reinforcement Learning", group: "Reasoning & Agents", level: 2, era: "deep", year: 2013, checked: "2026-12",
  eli5: "Deep reinforcement learning is learning by trial and error where a neural network decides what to do and gets rewards, like a video-game player getting better by practising.",
  analogy: "Teaching a dog tricks with treats, except the dog is a neural network, it can practise millions of times a day, and it learns from looking at raw screen pixels.",
  explain: [
    "Reinforcement learning (RL) trains an agent to choose actions to maximise long-term reward. Classic RL used tables or simple functions. Deep RL uses deep neural networks to read complex inputs such as images and to represent policies or value estimates.",
    "The breakthrough was DeepMind's Deep Q-Network (DQN): in 2013 an arXiv paper and a 2015 Nature paper showed a single network learning to play many Atari games from screen pixels and the score, reaching human-level on many of them. Tricks such as experience replay and a target network stabilised training. Policy-gradient methods followed, including A3C and PPO (Schulman et al., 2017), which became a workhorse for robotics, games and later RLHF.",
    "Deep RL powered AlphaGo, OpenAI Five (Dota 2), AlphaStar (StarCraft II), and robotic skills in simulation. It is also central to post-training of language models: RLHF optimises for human preference, and reasoning models use RL with verifiable rewards.",
    "Challenges: it can need enormous numbers of trials (sample inefficiency), be unstable and sensitive to settings, and exploit loopholes in the reward ('reward hacking') in ways designers did not intend. Training in the real world is slow and risky, so simulation and learning from human data are often used."
  ],
  steps: ["The agent observes the state (such as screen pixels).", "A neural network chooses an action.", "The environment returns a reward and a new state.", "Update the network to make high-reward behaviour more likely; repeat many times."],
  whyItMatters: "It showed machines can learn complex skills from raw experience, and is now a key tool for shaping language models.",
  limits: "Sample hungry, unstable, reward-design problems, and hard to transfer from simulation to reality.",
  misconceptions: ["Myth: RL agents understand the goal like people do. Reality: they optimise the reward they are given, even if the shortcut is not what designers meant."],
  related: ["reinforcement-learning", "alphago-mcts", "rlhf", "reasoning-models", "robotics-embodied-ai", "world-models"], people: ["volodymyr-mnih", "richard-sutton", "john-schulman", "david-silver", "pieter-abbeel"],
  sources: [{ t: "Human-level control through deep reinforcement learning (Nature)", u: "https://doi.org/10.1038/nature14236", k: "paper" }, { t: "Playing Atari with Deep Reinforcement Learning", u: "https://arxiv.org/abs/1312.5602", k: "paper", unverified: true }, { t: "Proximal Policy Optimization Algorithms", u: "https://arxiv.org/abs/1707.06347", k: "paper" }],
  learnMore: [{ t: "OpenAI Spinning Up in Deep RL", u: "https://spinningup.openai.com/", k: "course" }, { t: "Hugging Face Deep RL Course", u: "https://huggingface.co/learn/deep-rl-course", k: "course" }]
},
{
  id: "world-models", name: "World Models", group: "Reasoning & Agents", level: 3, era: "agentic", year: 2018, checked: "2026-12",
  eli5: "A world model is an AI's inner simulator of how things change, so it can imagine what will happen before it acts.",
  analogy: "Before you pour water into a glass you picture it filling. You run a small movie in your head. A world model gives machines that kind of mental rehearsal.",
  explain: [
    "A world model predicts how the environment will evolve given the agent's actions. With one, an agent can plan by imagining outcomes instead of trying everything in reality. David Ha and Jurgen Schmidhuber's 2018 'World Models' paper trained an agent largely inside a learned 'dream' of a car-racing game. Dreamer (Hafner et al.) and MuZero (DeepMind) learned latent models for planning and games.",
    "The term has become prominent in 2024-2026 debates. Some researchers, notably Yann LeCun, argue that language-only models lack grounded understanding of the physical world and that systems must learn predictive models from observation, proposing architectures such as JEPA (joint-embedding predictive architecture). Others argue large video and multimodal models trained at scale already learn useful implicit world models; OpenAI framed Sora as a step toward 'world simulators', and Google DeepMind's Genie models generate interactive, playable environments from images or prompts.",
    "Uses include robotics (practising in simulation), game agents, autonomous driving simulation and planning in reasoning systems.",
    "Skeptics note that generated video often breaks physics and that it is difficult to test whether a model truly captures causal structure rather than surface patterns. This is an active, unsettled research area."
  ],
  steps: ["Observe the world and compress it into a compact state.", "Learn to predict the next state given an action.", "Imagine many possible futures inside the model.", "Pick the action whose imagined future is best, then act."],
  whyItMatters: "Planning, safety and sample efficiency all benefit if an AI can simulate consequences before acting.",
  limits: "Learned models accumulate errors over long horizons and can imagine physically impossible outcomes; evaluating them is hard.",
  misconceptions: ["Myth: A video generator is automatically an accurate physics engine. Reality: visual realism does not guarantee correct physical reasoning."],
  related: ["deep-rl", "text-to-video", "robotics-embodied-ai", "alphago-mcts", "agi-asi"], people: ["david-ha", "jurgen-schmidhuber", "yann-lecun", "danijar-hafner"],
  sources: [{ t: "World Models (Ha and Schmidhuber)", u: "https://arxiv.org/abs/1803.10122", k: "paper" }, { t: "A Path Towards Autonomous Machine Intelligence (LeCun)", u: "https://openreview.net/forum?id=BZ5a1r-kVsf", k: "paper" }, { t: "Genie: Generative Interactive Environments", u: "https://arxiv.org/abs/2402.15391", k: "paper" }],
  learnMore: [{ t: "Interactive World Models paper site (worldmodels.github.io)", u: "https://worldmodels.github.io/", k: "article" }],
  confidence: "medium"
},
{
  id: "hallucination", name: "Hallucination", group: "Safety & Society", level: 1, era: "generative", year: 2022, confidence: "medium",
  eli5: "Sometimes an AI states something false with total confidence, like inventing a book that does not exist. That is called a hallucination.",
  analogy: "Like a student who never says 'I don't know' and fills every exam answer with something plausible-sounding. Fluent writing is not the same as knowing.",
  explain: [
    "A language model generates the most plausible continuation, not a checked fact. If it lacks the knowledge, it can still produce text with the right shape: fake citations, wrong dates, invented legal cases or non-existent functions in code. Researchers use 'hallucination' for output that is unfaithful to the source or untrue to the world; some prefer 'confabulation' because it avoids implying a perceptual experience.",
    "Causes include gaps and errors in training data, the training objective rewarding plausible text over calibrated uncertainty, ambiguous prompts, pressure to answer rather than abstain, and mistakes that snowball since each token conditions the next. Studies suggest models often have some internal signal about what they do not know, but that is not always expressed.",
    "Mitigations help but do not eliminate the issue: retrieval-augmented generation grounds answers in documents; tool use lets models calculate or look things up; training that rewards honest 'I am not sure' answers; asking for citations and verifying them; self-consistency checks; and reasoning before answering. Evaluation benchmarks such as TruthfulQA measure related tendencies.",
    "Practical advice: treat fluent output as a draft. Verify names, numbers, quotes, legal and medical claims against reliable sources, especially in high-stakes settings. Several real court filings have been sanctioned for citing cases an AI invented."
  ],
  steps: ["The model faces a question it cannot reliably answer.", "It still produces fluent, plausible text.", "No built-in fact-check catches the error.", "Mitigation: ground in sources, use tools, ask for uncertainty, verify."],
  whyItMatters: "It is the main reliability problem for language models and the reason human checking remains essential.",
  limits: "No current method removes hallucinations entirely; reducing them often trades off against helpfulness or coverage.",
  misconceptions: ["Myth: Hallucinations are random glitches that will vanish with the next version. Reality: they are a consequence of how models are trained; they are decreasing but not gone.", "Myth: The AI is lying. Reality: lying implies intent; the model has no intent to deceive, it produces plausible text."],
  related: ["rag", "language-model", "alignment", "evaluation-benchmarks", "chain-of-thought", "agents-tool-use"], people: ["ziwei-ji", "pascale-fung", "stephanie-lin"],
  sources: [{ t: "Survey of Hallucination in Natural Language Generation (Ji et al.)", u: "https://arxiv.org/abs/2202.03629", k: "paper" }, { t: "TruthfulQA: Measuring How Models Mimic Human Falsehoods", u: "https://arxiv.org/abs/2109.07958", k: "paper", unverified: true }],
  learnMore: [{ t: "Lilian Weng: Extrinsic Hallucinations in LLMs", u: "https://lilianweng.github.io/posts/2024-07-07-hallucination/", k: "article" }, { t: "Karpathy: Intro to Large Language Models", u: "https://www.youtube.com/watch?v=zjkBMFhNj_g", k: "video" }]
},
{
  id: "alignment", name: "AI Alignment", group: "Safety & Society", level: 2, era: "generative", year: 2016, confidence: "medium",
  eli5: "Alignment is the challenge of making AI systems actually do what people want and value, not just what we literally typed.",
  analogy: "The old story of the genie: you wish for 'the most money possible' and get a cursed result. Alignment is about getting AI to grasp the intention behind a request, not just its wording.",
  explain: [
    "Alignment research asks how to build AI whose goals and behaviour match human intentions and values. Problems appear even in simple systems: a game-playing agent rewarded for score may loop through a loophole instead of finishing the race, called specification gaming or reward hacking. The 2016 paper 'Concrete Problems in AI Safety' (Amodei, Olah and others) laid out practical issues such as side effects, reward hacking, safe exploration and distribution shift.",
    "For today's language models, alignment work includes instruction tuning, RLHF, Constitutional AI and DPO to make assistants helpful, honest and harmless; red-teaming to find failures; interpretability to inspect internals; and evaluations for deception, sycophancy and dangerous capabilities. Labs have published frameworks (such as responsible scaling and preparedness policies) tying safeguards to capability levels.",
    "Researchers disagree on how hard alignment is and what the biggest risks are. Some focus on present harms such as bias, misinformation and misuse; others stress long-term risk if far more capable systems pursue goals we did not intend; many see these as complementary. 'Scalable oversight' studies how humans can supervise systems that may exceed them in some tasks, and there are open problems about whose values to align to.",
    "Alignment is not only technical. Choices about what behaviour is acceptable involve ethics, law and public input."
  ],
  steps: ["Specify what we want (hard to write down).", "Train with feedback, principles and demonstrations.", "Test adversarially and inspect internals.", "Monitor in deployment and adjust."],
  whyItMatters: "As AI systems act more autonomously, whether they reliably pursue what we intend becomes a central safety question.",
  limits: "Human preferences are inconsistent, training can teach appearances of good behaviour, and no one has a complete solution.",
  misconceptions: ["Myth: Alignment means making AI obedient or politically biased. Reality: it is about intended behaviour and avoiding harm; what that means is itself debated."],
  related: ["rlhf", "constitutional-ai", "interpretability", "red-teaming", "agi-asi", "hallucination"], people: ["stuart-russell", "paul-christiano", "jan-leike", "dario-amodei", "nick-bostrom"],
  sources: [{ t: "Concrete Problems in AI Safety", u: "https://arxiv.org/abs/1606.06565", k: "paper", unverified: true }, { t: "Specification gaming: the flip side of AI ingenuity (DeepMind)", u: "https://deepmind.google/discover/blog/specification-gaming-the-flip-side-of-ai-ingenuity/", k: "official" }],
  learnMore: [{ t: "Stuart Russell: Human Compatible (book page)", u: "https://en.wikipedia.org/wiki/Human_Compatible", k: "wiki" }, { t: "Anthropic Research", u: "https://www.anthropic.com/research", k: "official" }]
},
{
  id: "interpretability", checked: "2026-12", name: "Interpretability", group: "Safety & Society", level: 3, era: "agentic", year: 2020,
  eli5: "Interpretability is the science of opening up an AI and figuring out what is going on inside, like an X-ray for a neural network.",
  analogy: "A calculator we can fully explain from its wiring. A neural network is more like a brain scan project: we can see billions of numbers lighting up but must work to understand which parts mean what.",
  explain: [
    "Neural networks learn their own internal representations; nobody writes the rules. Interpretability tries to reverse-engineer them. Early work visualised which image patterns make neurons fire and, in the Distill 'Circuits' thread (Chris Olah and colleagues, 2020), looked for small sub-networks implementing recognisable computations.",
    "A difficulty is superposition: networks seem to pack many more features than they have neurons, so single neurons often respond to mixtures of unrelated things. Anthropic's 'Toy Models of Superposition' (2022) studied this, and later work used sparse autoencoders to pull out cleaner, more interpretable features. In 2024, Anthropic reported finding millions of features in a production-scale model (Claude 3 Sonnet) and showed that amplifying a feature, such as one for the Golden Gate Bridge, changed behaviour. Other groups, including OpenAI, Google DeepMind and academic labs, use similar tools plus methods like activation patching and probing.",
    "Goals include debugging, spotting hidden failure modes such as deception, and giving safety assurances that go beyond testing outputs. Interpretability can also yield scientific insight, for example how models do arithmetic or plan rhymes.",
    "Honest caveats: current methods explain only a fraction of a model's computation, findings may not scale or generalise, and it is unclear whether we will understand frontier models well enough in time to rely on this for safety."
  ],
  steps: ["Record the model's internal activations on many inputs.", "Decompose them into features (for example with sparse autoencoders).", "Label what each feature responds to.", "Test by turning features up or down and checking behaviour."],
  whyItMatters: "Seeing inside models could make AI safer, more debuggable and more trustworthy than judging only by outputs.",
  limits: "Covers only part of the computation, labour-intensive, and explanations can be misleading if not causally tested.",
  misconceptions: ["Myth: Attention maps already explain the model. Reality: they show part of the story; causal tests are needed."],
  related: ["alignment", "transformer", "self-attention", "red-teaming", "autoencoders", "neural-network"], people: ["chris-olah", "neel-nanda", "nelson-elhage", "tom-henighan"],
  sources: [{ t: "Zoom In: An Introduction to Circuits (Distill)", u: "https://distill.pub/2020/circuits/zoom-in/", k: "article" }, { t: "Toy Models of Superposition", u: "https://arxiv.org/abs/2209.10652", k: "paper" }, { t: "Scaling Monosemanticity (Anthropic)", u: "https://transformer-circuits.pub/2024/scaling-monosemanticity/", k: "official" }],
  learnMore: [{ t: "Transformer Circuits Thread", u: "https://transformer-circuits.pub/", k: "official" }, { t: "Distill", u: "https://distill.pub/", k: "article" }]
},
{
  id: "red-teaming", checked: "2026-12", name: "Red Teaming", group: "Safety & Society", level: 1, era: "generative", year: 2022,
  eli5: "Red teaming means hiring people (or other AIs) to try hard to break an AI on purpose, so problems are found and fixed before real users hit them.",
  analogy: "Like a bank hiring a professional to try to break into its vault. The attempt is friendly, but it reveals weak locks before real thieves find them.",
  explain: [
    "The term comes from military and security practice, where a 'red team' plays the adversary. For AI, red teamers probe a model for harmful or unwanted behaviour: giving dangerous instructions, leaking private data, showing bias, producing deception, or being 'jailbroken' by clever prompts. Techniques include role-play tricks, encoded or translated requests, multi-turn pressure and attacks via documents or tools (prompt injection).",
    "Red teaming can be manual, with domain experts such as biosecurity or cybersecurity specialists, or automated: researchers (Perez et al., 2022) used language models to generate test attacks, and Anthropic published findings on red-teaming at scale. Labs commonly run external red-team programmes before launches and publish results in model or system cards, and organisations such as government AI safety institutes run evaluations of frontier models.",
    "Findings feed back into training and safeguards: refusal training, classifiers that screen inputs and outputs, and rules for deployment. Bug-bounty style programmes also reward public reports.",
    "It is useful but incomplete. Testing can show vulnerabilities but never prove absence; attackers keep inventing new methods; and decisions about what counts as harmful involve judgement. As agents gain tools and access, red teaming expands to test what they can do, not just what they say."
  ],
  steps: ["Define risks to test (misuse, privacy, bias, agent actions).", "Attackers craft prompts and scenarios to elicit failures.", "Record successes and categorise them.", "Fix with training and safeguards, then re-test."],
  whyItMatters: "It is a main practical method for finding weaknesses before deployment, and supports transparency and regulation.",
  limits: "Cannot prove safety, depends on tester creativity and coverage, and fixes can be bypassed by new attacks.",
  misconceptions: ["Myth: If a model passes red teaming it is safe. Reality: it means known attacks were tried, not that none exist."],
  related: ["alignment", "constitutional-ai", "rlhf", "ai-regulation", "agents-tool-use", "interpretability"], people: ["deep-ganguli", "ethan-perez", "jack-clark"],
  sources: [{ t: "Red Teaming Language Models to Reduce Harms (Ganguli et al.)", u: "https://arxiv.org/abs/2209.07858", k: "paper" }, { t: "Red Teaming Language Models with Language Models (Perez et al.)", u: "https://arxiv.org/abs/2202.03286", k: "paper" }],
  learnMore: [{ t: "NIST AI Risk Management Framework", u: "https://www.nist.gov/itl/ai-risk-management-framework", k: "official" }, { t: "Lilian Weng: Adversarial Attacks on LLMs", u: "https://lilianweng.github.io/posts/2023-10-25-adv-attack-llm/", k: "article" }]
},
{
  id: "synthetic-data", checked: "2026-12", name: "Synthetic Data", group: "Training & Efficiency", level: 2, era: "agentic", year: 2022,
  eli5: "Synthetic data is practice material made by AI or by computer programs rather than collected from the real world, used to train other AIs.",
  analogy: "A flight simulator creates endless practice scenarios, including emergencies that are rare or dangerous in real life. Synthetic data does the same for AI training.",
  explain: [
    "Real, high-quality data is limited, expensive, private or unevenly distributed. Synthetic data is generated artificially: by simulators (robots practising in virtual worlds), by rules and programs (math problems with known answers), or by other AI models (a strong model writing questions, answers and explanations).",
    "In language, Self-Instruct (2022) had a model generate its own instruction data, and Stanford's Alpaca used such data to tune a smaller model. Microsoft's Phi series ('Textbooks Are All You Need', 2023) showed that small models trained on carefully curated and synthetic 'textbook-quality' material can punch above their size. Reasoning models rely heavily on generated problems and solutions that can be automatically verified, such as code that passes tests. Image and robotics work uses simulation extensively.",
    "Risks: if models train repeatedly on their own output, diversity can shrink and errors compound, a phenomenon called model collapse (Shumailov et al., 2023), though the severity depends on how data is mixed with real data and filtered. Synthetic data can also copy a teacher model's biases and mistakes, and license terms may limit using some models' outputs.",
    "Best practice mixes synthetic with real data, filters aggressively, verifies correctness when possible, and tracks provenance."
  ],
  steps: ["Choose a generator (simulator, program or strong model).", "Produce many examples, often with verification or filtering.", "Mix with real data.", "Train and check for quality, diversity and bias."],
  whyItMatters: "It may relieve data shortages, improve privacy, and supplies the practice problems that power reasoning and robotics training.",
  limits: "Risk of model collapse, inherited errors, and lack of true novelty if not anchored to real data.",
  misconceptions: ["Myth: Synthetic data means fake and useless. Reality: well-verified synthetic data is effective, especially where answers can be checked."],
  related: ["distillation", "instruction-tuning", "pretraining", "reasoning-models", "robotics-embodied-ai", "big-data-datasets"], people: ["yizhong-wang", "sebastien-bubeck", "ilia-shumailov"],
  sources: [{ t: "Self-Instruct: Aligning Language Models with Self-Generated Instructions", u: "https://arxiv.org/abs/2212.10560", k: "paper" }, { t: "Textbooks Are All You Need (Phi-1)", u: "https://arxiv.org/abs/2306.11644", k: "paper" }, { t: "The Curse of Recursion: Training on Generated Data Makes Models Forget", u: "https://arxiv.org/abs/2305.17493", k: "paper" }],
  learnMore: [{ t: "Hugging Face: Cosmopedia (synthetic pretraining data)", u: "https://huggingface.co/blog/cosmopedia", k: "article" }, { t: "Stanford CS336", u: "https://stanford-cs336.github.io/spring2025/", k: "course" }]
},
{
  id: "open-weights", checked: "2026-12", name: "Open-Weights Models", group: "Safety & Society", level: 2, era: "generative", year: 2023,
  eli5: "Some companies publish a trained AI model's numbers so anyone can download, run and tweak it on their own computers.",
  analogy: "A closed model is a restaurant: you taste the dish but cannot see the kitchen. An open-weights model gives you the finished meal to take home, though not necessarily the full recipe or the original ingredients.",
  explain: [
    "A model's weights are the learned numbers that define it. 'Open-weights' means these files are released for download, so users can run the model locally, fine-tune it, quantize it and inspect it. This differs from 'open source' in the strict sense, which would include training code, data and a permissive licence; many releases offer weights under custom licences with limits, so definitions are debated. The Open Source Initiative has published its own definition of open-source AI.",
    "Meta's Llama family (February 2023 onward) kicked off a wave: Llama 2 (2023) allowed broad commercial use under a custom licence. Mistral released compact, strong models and the Mixtral mixture-of-experts. Chinese labs such as DeepSeek and Alibaba (Qwen) released competitive open models, and OpenAI released open-weight models in 2025. Hugging Face became the main hub for sharing them.",
    "Benefits: privacy (data stays on your machine), customisation, lower cost, research transparency, reduced dependence on a single vendor, and local use without internet. Concerns: once released, safeguards can be removed by fine-tuning and a release cannot be recalled, so some argue for caution on the most capable models; others counter that openness aids security research, competition and oversight, and that evidence of marginal risk is still limited.",
    "Open models usually trail the very best closed models by some margin that has varied over time, though the gap narrowed repeatedly."
  ],
  steps: ["A lab trains a model and publishes the weights and a licence.", "Anyone downloads it (for example via Hugging Face).", "Run locally, optionally quantized for smaller hardware.", "Fine-tune or build products, following the licence terms."],
  whyItMatters: "It widens who can build with and study frontier-class AI, but also shapes the safety and policy debate about release.",
  limits: "Licence terms vary, training data is usually undisclosed, and misuse safeguards are weaker after release.",
  misconceptions: ["Myth: Open-weights equals open source. Reality: often the data, training code or unrestricted licence are missing."],
  related: ["lora-peft", "quantization", "fine-tuning", "ai-regulation", "distillation", "mixture-of-experts"], people: ["yann-lecun", "arthur-mensch", "clement-delangue"],
  sources: [{ t: "Llama 2: Open Foundation and Fine-Tuned Chat Models", u: "https://arxiv.org/abs/2307.09288", k: "paper" }, { t: "Mistral 7B", u: "https://arxiv.org/abs/2310.06825", k: "paper" }, { t: "Open Source Initiative: Open Source AI Definition", u: "https://opensource.org/ai", k: "official" }],
  learnMore: [{ t: "Hugging Face Hub documentation", u: "https://huggingface.co/docs/hub/index", k: "official" }, { t: "Stanford AI Index Report", u: "https://aiindex.stanford.edu/report/", k: "data" }]
}
);
