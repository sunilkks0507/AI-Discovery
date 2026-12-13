(globalThis.AI = globalThis.AI || {}); AI.eras = AI.eras || [];
AI.eras.push(
{
  id: "prehistory", checked: "2026-12", name: "Myths & Mechanical Dreams", start: -350, end: 1942,
  tagline: "Long before computers, people imagined thinking machines and slowly built the logic to describe thought.",
  color: "#e0953a",
  story: [
    "People dreamed of artificial minds long before anyone could build one. Greek myths told of Talos, a bronze guardian, and of golden helpers forged by Hephaestus. Jewish folklore imagined the Golem, a clay figure brought to life. These stories were less about engineering than about a question that never went away: could made things think, and what would we owe them, or fear from them?",
    "Craftsmen turned the dream into clockwork. In the 1700s, automata such as Jacques de Vaucanson's mechanical duck and the Jaquet-Droz writing figures amazed audiences, while the Mechanical Turk chess 'machine' of 1770 turned out to hide a human player. The lesson was early and lasting: it is easy to be fooled into seeing intelligence, and hard to tell show from substance.",
    "The deeper groundwork was mathematical. Ramon Llull, Gottfried Leibniz and later George Boole argued that reasoning might be reduced to symbols and rules; Boole's 1854 work showed logic could be written as algebra. Gottlob Frege then built modern formal logic in 1879. Charles Babbage designed a programmable Analytical Engine, and Ada Lovelace, in her 1843 notes, saw that such a machine could manipulate symbols beyond numbers, though she cautioned that it could not originate anything on its own.",
    "In 1936 Alan Turing described an abstract machine that could carry out any step-by-step procedure, giving a precise meaning to 'computation' and showing there are questions no algorithm can answer. Karel Capek's play R.U.R. (published 1920, first staged 1921) gave the world the word 'robot'. Meanwhile, wartime problems such as aiming anti-aircraft guns pushed Norbert Wiener and colleagues toward feedback and control, the seeds of cybernetics.",
    "What was missing was hardware fast enough to run these ideas and a theory linking brains to computation. Both arrived within a few years, and the next era is where the field gets its name."
  ],
  whatChanged: "Thinking was reframed as something that might be written down as symbols and rules, which a machine could in principle carry out.",
  keyIdeas: ["Formal logic as algebra (Boole, Frege)", "Programmable machines (Babbage, Lovelace)", "Universal computation (Turing, 1936)", "Feedback and control (early cybernetics)", "Automata and the illusion of intelligence"],
  mood: "Wonder and speculation",
  sources: [
    { t: "Ada Lovelace (Wikipedia)", u: "https://en.wikipedia.org/wiki/Ada_Lovelace", k: "wiki" },
    { t: "History of artificial intelligence (Wikipedia)", u: "https://en.wikipedia.org/wiki/History_of_artificial_intelligence", k: "wiki", unverified: true },
    { t: "Computer History Museum", u: "https://www.computerhistory.org/", k: "museum", unverified: true }
  ]
},
{
  id: "birth", checked: "2026-12", name: "The Birth of AI", start: 1943, end: 1956,
  tagline: "Brains, computers and logic collide, and a summer workshop gives the field its name.",
  color: "#e47a3a",
  story: [
    "In 1943 neurophysiologist Warren McCulloch and logician Walter Pitts published a model in which simple on/off neurons, wired together, could compute logical statements. It was a crude cartoon of a real brain, but it suggested that thinking might be a kind of computing. Donald Hebb's 1949 idea that connections strengthen with use gave learning a possible mechanism.",
    "Electronic computers appeared at the same time: ENIAC in 1945, then stored-program machines. Claude Shannon's 1948 information theory gave a way to measure and send information, and in 1950 he described how a computer could play chess. That same year Alan Turing's paper 'Computing Machinery and Intelligence' sidestepped the slippery question 'can machines think?' by proposing an imitation game, now called the Turing test. Early programs followed, such as Christopher Strachey's and Arthur Samuel's checkers players, and Samuel's work showed a program could improve with experience.",
    "In 1955 John McCarthy, Marvin Minsky, Nathaniel Rochester and Claude Shannon proposed a summer study at Dartmouth College, and McCarthy chose the name 'artificial intelligence'. The 1956 workshop was less a breakthrough than a gathering: attendees included Allen Newell and Herbert Simon, who demonstrated their Logic Theorist program, which proved theorems from a logic textbook. Accounts differ on how much the group truly agreed; many attendees came and went.",
    "The founders were bold. The proposal assumed every aspect of learning or intelligence could in principle be described precisely enough for a machine to simulate it. Two camps were already visible: those who wanted to build intelligence from symbols and rules, and those inspired by neurons and learning. Their rivalry would shape the field for decades.",
    "With a name, a community and a few striking programs, AI had momentum. The next years would bring heady optimism and much money."
  ],
  whatChanged: "AI became a named research field, built on the idea that thinking can be studied as computation.",
  keyIdeas: ["Artificial neurons as logic (McCulloch-Pitts)", "The imitation game (Turing)", "Information theory (Shannon)", "Learning programs (Samuel's checkers)", "The Dartmouth proposal and the name 'AI'"],
  mood: "Bold founding optimism",
  sources: [
    { t: "Dartmouth workshop (Wikipedia)", u: "https://en.wikipedia.org/wiki/Dartmouth_workshop", k: "wiki" },
    { t: "Computing Machinery and Intelligence (Wikipedia)", u: "https://en.wikipedia.org/wiki/Computing_Machinery_and_Intelligence", k: "wiki" },
    { t: "History of artificial intelligence (Wikipedia)", u: "https://en.wikipedia.org/wiki/History_of_artificial_intelligence", k: "wiki" }
  ]
},
{
  id: "golden", checked: "2026-12", name: "Golden Years & Symbolic AI", start: 1956, end: 1974,
  tagline: "Programs prove theorems, chat, and drive a robot, and researchers promise much more.",
  color: "#e5603f", 
  story: [
    "The years after Dartmouth were exhilarating. Newell and Simon's Logic Theorist and General Problem Solver treated thinking as search through possible steps. John McCarthy created Lisp in 1958, which became the favorite language of AI research. Programs solved algebra word problems, played checkers, and proved geometry theorems. Government agencies, especially DARPA in the United States, funded labs at MIT, Stanford and Carnegie Mellon with few strings attached.",
    "Two very different ideas grew side by side. The symbolic approach wrote knowledge as rules and manipulated it with logic. The connectionist approach, led by Frank Rosenblatt's perceptron (1958), let a machine learn from examples by adjusting numerical weights, and the press ran excited stories about it. Meanwhile Joseph Weizenbaum's ELIZA (1966) mimicked a therapist with simple pattern matching, and he was disturbed by how readily people confided in it. Shakey, an SRI robot, combined vision, planning and movement from the late 1960s. Terry Winograd's SHRDLU understood commands in a tiny blocks world.",
    "Predictions ran far ahead of results. Herbert Simon forecast in 1965 that machines would within twenty years do any work a man can do, and Minsky made similarly bold claims. The programs worked in narrow toy worlds: a few blocks, a handful of rules. Real language and the real world proved messy, because small problems blew up into enormous numbers of possibilities, a problem called combinatorial explosion. Early machine translation, funded heavily, disappointed; a 1966 US report (ALPAC) judged it slower and costlier than humans.",
    "A sharp blow to the neural-network camp came in 1969, when Marvin Minsky and Seymour Papert's book Perceptrons showed that single-layer perceptrons could not learn some simple patterns. They did not prove that deeper networks were doomed, but many readers took away that conclusion, and funding for neural approaches dried up.",
    "By the early 1970s the gap between promises and delivery was hard to ignore, and patient funders began to ask hard questions."
  ],
  whatChanged: "AI showed that computers could reason and converse in narrow settings, but overpromising set up a backlash.",
  keyIdeas: ["Reasoning as search", "Symbolic knowledge and Lisp", "The perceptron and learning from examples", "Toy worlds (SHRDLU) and ELIZA-style chat", "Combinatorial explosion"],
  mood: "Wild optimism",
  sources: [
    { t: "ELIZA (Wikipedia)", u: "https://en.wikipedia.org/wiki/ELIZA", k: "wiki" },
    { t: "Perceptrons (book) (Wikipedia)", u: "https://en.wikipedia.org/wiki/Perceptrons_(book)", k: "wiki" },
    { t: "Shakey the robot (Wikipedia)", u: "https://en.wikipedia.org/wiki/Shakey_the_robot", k: "wiki" }
  ]
},
{
  id: "winter1", checked: "2026-12", name: "First AI Winter", start: 1974, end: 1980,
  tagline: "Promises meet reality; funders cut back and researchers learn how hard the problem is.",
  color: "#df4a5c",
  story: [
    "By the early 1970s patience was running out. In Britain, mathematician James Lighthill was asked to review the field, and his 1973 report judged that AI had failed to deliver on its grand aims, especially because of combinatorial explosion. Following it, UK funding for much of AI research was sharply reduced, though some centers survived.",
    "In the United States, DARPA grew more demanding. Congress's Mansfield Amendment pushed military research toward directly useful goals, and a major speech-understanding program fell short of its targets. Neural-network research, already hurt by the Minsky-Papert critique, had little support. Money and graduate students moved elsewhere, and the field grew wary of the label 'AI'.",
    "The setbacks had real technical causes. Computers of the time were tiny by today's standards, with little memory and speed. Programs that shone on toy examples fell apart on real ones, because they lacked the vast background knowledge people use without noticing: the commonsense problem. Researchers also hit theory limits, learning that many problems are intractable as they scale.",
    "Yet the period was not empty. Work on knowledge-based programs continued: MYCIN, developed at Stanford in the 1970s, suggested antibiotic treatments for blood infections using hundreds of rules, and Prolog, a logic programming language, spread in Europe. The lesson many drew was that narrow, specialized expertise could be captured even when general intelligence could not.",
    "That insight, to focus on narrow expert knowledge, pointed to a way back into favor, and soon companies were willing to pay."
  ],
  whatChanged: "Funding shrank and the field learned that general intelligence was far harder than early demos suggested, steering it toward narrow expertise.",
  keyIdeas: ["Combinatorial explosion", "The commonsense knowledge problem", "Hype cycles and funding winters", "MYCIN and rule-based expertise", "Logic programming (Prolog)"],
  mood: "Sobering disappointment",
  sources: [
    { t: "AI winter (Wikipedia)", u: "https://en.wikipedia.org/wiki/AI_winter", k: "wiki" },
    { t: "Lighthill report (Wikipedia)", u: "https://en.wikipedia.org/wiki/Lighthill_report", k: "wiki" },
    { t: "MYCIN (Wikipedia)", u: "https://en.wikipedia.org/wiki/MYCIN", k: "wiki" }
  ]
},
{
  id: "expert", checked: "2026-12", name: "Expert Systems Boom", start: 1980, end: 1987,
  tagline: "Rule-based programs capture human expertise, businesses invest billions, and neural nets quietly return.",
  color: "#d1457d",
  story: [
    "Expert systems brought AI out of the lab and into business. These programs encoded the know-how of specialists as hundreds or thousands of if-then rules. The best-known, XCON (also called R1), built at Carnegie Mellon for Digital Equipment Corporation, configured computer orders and was credited with saving the company large sums. Corporations rushed to hire knowledge engineers and buy tools.",
    "Governments joined in. In 1982 Japan launched its Fifth Generation Computer Systems project, aiming at machines that reasoned in logic, which alarmed the US and UK into fresh programs such as the Microelectronics and Computer Technology Corporation (MCC) and Britain's Alvey. Specialized Lisp machines, from firms like Symbolics, were sold as the ideal AI workstations. Douglas Lenat began Cyc in 1984, an attempt to write down common sense by hand.",
    "Underneath, a second revolution was brewing. John Hopfield's 1982 network and the Boltzmann machine of Geoffrey Hinton and Terry Sejnowski revived interest in neural nets. In 1986 David Rumelhart, Hinton and Ronald Williams popularized backpropagation, a method for training multi-layer networks (with earlier versions by Paul Werbos and others), and the two-volume Parallel Distributed Processing collection spread the idea. Multi-layer networks could learn patterns a single perceptron could not.",
    "But expert systems had a flaw: they were brittle, expensive to update, and clueless outside their narrow domain. Knowledge had to be extracted painstakingly from experts and kept current by hand. As desktop computers grew powerful and cheap, the market for specialized Lisp hardware began to collapse around 1987.",
    "The boom ended not with a bang but with a slow realization that hand-written rules would not scale to the messiness of the real world."
  ],
  whatChanged: "AI became a commercial industry, and backpropagation gave neural networks a practical way to learn.",
  keyIdeas: ["Expert systems and knowledge engineering", "Backpropagation for multi-layer nets", "Hopfield nets and Boltzmann machines", "Lisp machines", "National AI programs (Japan's Fifth Generation)"],
  mood: "Corporate gold rush",
  sources: [
    { t: "Xcon (Wikipedia)", u: "https://en.wikipedia.org/wiki/Xcon", k: "wiki" },
    { t: "Fifth generation computer (Wikipedia)", u: "https://en.wikipedia.org/wiki/Fifth_Generation_Computer_Systems", k: "wiki" },
    { t: "Backpropagation (Wikipedia)", u: "https://en.wikipedia.org/wiki/Backpropagation", k: "wiki", unverified: true }
  ]
},
{
  id: "winter2", checked: "2026-12", name: "Second Winter & Quiet Revolution", start: 1987, end: 1999,
  tagline: "The hype collapses again, while statistics and learning quietly take over.",
  color: "#bd4ba0",
  story: [
    "Around 1987 the expert-systems market crashed. Lisp-machine makers lost customers to cheaper workstations, companies found their rule bases costly to maintain, and DARPA scaled back its Strategic Computing program. Japan's Fifth Generation project ended in the early 1990s without delivering its hoped-for breakthrough. Many researchers avoided the term 'AI', preferring labels such as machine learning, informatics or pattern recognition.",
    "Behind the gloom, a quiet revolution was changing methods. Instead of hand-writing knowledge, researchers let programs learn from data using probability and statistics. Judea Pearl's work on Bayesian networks (1988) gave a principled way to reason under uncertainty. IBM's speech and translation teams showed that statistical models could beat rule-based ones. Support vector machines (Corinna Cortes and Vladimir Vapnik, 1995), decision trees and boosting became workhorses with solid mathematical backing.",
    "Neural networks survived in the corners. Yann LeCun's convolutional networks (LeNet) read handwritten digits on bank checks in the 1990s, a real commercial deployment. In 1997 Sepp Hochreiter and Jurgen Schmidhuber introduced LSTM, which helped networks remember over longer sequences. Gerald Tesauro's TD-Gammon learned backgammon by playing itself, and Sutton and Barto's book consolidated reinforcement learning. Rodney Brooks argued for robots that act in the world instead of reasoning over symbols.",
    "The era's public highlight came in May 1997, when IBM's Deep Blue defeated world chess champion Garry Kasparov in a match. Deep Blue relied on specialized hardware and massive search plus human-tuned evaluation rather than learning, so many observers said it showed little about general intelligence. Still, it showed machines could surpass the best humans at a prized intellectual game.",
    "By the end of the decade, the ingredients for a comeback existed: sound statistical methods, working neural nets, and a growing internet generating data."
  ],
  whatChanged: "AI shifted from hand-written rules to learning from data, grounded in statistics and rigorous evaluation.",
  keyIdeas: ["Probabilistic reasoning and Bayesian networks", "Support vector machines and boosting", "Convolutional networks (LeNet)", "LSTM memory", "Brute-force search (Deep Blue)"],
  mood: "Quiet rebuilding",
  sources: [
    { t: "AI winter (Wikipedia)", u: "https://en.wikipedia.org/wiki/AI_winter", k: "wiki" },
    { t: "Deep Blue (chess computer) (Wikipedia)", u: "https://en.wikipedia.org/wiki/Deep_Blue_(chess_computer)", k: "wiki" },
    { t: "Long short-term memory (Wikipedia)", u: "https://en.wikipedia.org/wiki/Long_short-term_memory", k: "wiki" }
  ]
},
{
  id: "ml", checked: "2026-12", name: "Machine Learning Era", start: 2000, end: 2011,
  tagline: "The web creates oceans of data, and learning systems quietly power search, spam filters and recommendations.",
  color: "#9a58c4",
  story: [
    "The new century made data abundant. Search engines, online shops, and social sites logged billions of clicks, words and photos. Statistical machine learning, long thought a niche, became the engine of the web: spam filters, search ranking, ad targeting and product recommendations all learned from examples. Methods such as random forests, gradient boosting and SVMs dominated practical work.",
    "Showcases captured public attention. In 2005 a Stanford car named Stanley won the DARPA Grand Challenge by driving itself across a desert course. From 2006 to 2009 the Netflix Prize offered a million dollars for better movie recommendations and proved that blending many models wins. In February 2011 IBM's Watson beat champions at the quiz show Jeopardy!, combining language processing and massive text retrieval.",
    "Meanwhile deep learning was incubating. In 2006 Geoffrey Hinton and colleagues showed that stacks of neural layers could be trained effectively with a layer-by-layer approach, and the phrase 'deep learning' began to catch on. Fei-Fei Li and collaborators began building ImageNet in 2009, a vast labeled photo collection that would later become pivotal. Researchers also found that graphics chips (GPUs), made for video games, could train networks far faster; NVIDIA released its CUDA platform in 2007.",
    "Speech recognition offered the first glimpse of what was coming: around 2010-2012 deep networks sharply cut errors in systems from Microsoft, Google and others. Apple's Siri arrived on the iPhone in 2011, putting a talking assistant in millions of pockets, though its abilities were narrow.",
    "By 2011 the three ingredients of the next revolution were all in place: big datasets, cheap parallel computing, and better training tricks. Someone just had to combine them dramatically."
  ],
  whatChanged: "Learning from large datasets became the mainstream way to build AI, and the raw materials for deep learning fell into place.",
  keyIdeas: ["Learning from web-scale data", "Ensembles and boosting", "GPUs for general computing", "Labeled datasets (ImageNet)", "Deep belief nets and the return of deep nets"],
  mood: "Data-driven pragmatism",
  sources: [
    { t: "Watson (computer) (Wikipedia)", u: "https://en.wikipedia.org/wiki/Watson_(computer)", k: "wiki" },
    { t: "Netflix Prize (Wikipedia)", u: "https://en.wikipedia.org/wiki/Netflix_Prize", k: "wiki" },
    { t: "ImageNet (Wikipedia)", u: "https://en.wikipedia.org/wiki/ImageNet", k: "wiki" }
  ]
},
{
  id: "deep", checked: "2026-12", name: "Deep Learning Revolution", start: 2012, end: 2016,
  tagline: "Deep neural networks smash records in vision, speech and games, and the world takes notice.",
  color: "#7b66dd",
  story: [
    "In September 2012 a neural network called AlexNet, built by Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton, won the ImageNet image-recognition contest by a stunning margin, with error around 15 percent against about 26 percent for the runner-up. It ran on two gaming GPUs. The result convinced much of the field that deep learning, trained on big data with powerful chips, simply worked, and money and talent flowed in.",
    "Records fell across areas. Vision systems approached and then surpassed human-level scores on benchmark tasks; ResNet (2015) made very deep networks trainable through shortcut connections. In language, Tomas Mikolov's word2vec (2013) represented words as vectors capturing meaning, and sequence-to-sequence models with attention (2014) powered neural machine translation, which Google deployed in 2016. Ian Goodfellow's GANs (2014) generated the first convincing synthetic images.",
    "Deep reinforcement learning reached games. DeepMind, acquired by Google in 2014, trained a network to play Atari games from raw pixels. In March 2016 its AlphaGo defeated Lee Sedol, a top Go professional, four games to one, a feat many experts had expected to be a decade away because Go's search space is enormous. Tech giants hired academics wholesale, opened open-source tools like TensorFlow (2015), and OpenAI was founded in late 2015.",
    "Concerns also emerged. Researchers documented biased results in face recognition and other systems, and unexpected failures such as adversarial examples, in which tiny pixel changes fool a network. Understanding why deep networks worked lagged behind their performance. Still, one architecture would soon unify much of this progress."
  ],
  whatChanged: "Deep learning overtook other methods in vision, speech and games, making neural networks the center of AI.",
  keyIdeas: ["GPU-trained deep nets (AlexNet)", "Word vectors (word2vec)", "Residual networks (ResNet)", "GANs", "Deep reinforcement learning (DQN, AlphaGo)"],
  mood: "Explosive breakthrough",
  sources: [
    { t: "AlexNet (Wikipedia)", u: "https://en.wikipedia.org/wiki/AlexNet", k: "wiki" },
    { t: "AlphaGo (Wikipedia)", u: "https://en.wikipedia.org/wiki/AlphaGo", k: "wiki" },
    { t: "Deep learning (Wikipedia)", u: "https://en.wikipedia.org/wiki/Deep_learning", k: "wiki" }
  ]
},
{
  id: "transformer", checked: "2026-12", name: "Transformers & Foundation Models", start: 2017, end: 2021,
  tagline: "One architecture, trained on text at scale, begins to do many tasks at once.",
  color: "#5a82ee",
  story: [
    "In June 2017 eight Google researchers published 'Attention Is All You Need', introducing the transformer. Unlike earlier recurrent networks, it processed all words of a text in parallel using self-attention, which suited modern chips and trained much faster. It was first demonstrated on translation, but its real impact was as a general building block.",
    "The next recipe was pretraining: first learn from huge amounts of unlabeled text, then adapt to specific tasks. OpenAI's GPT (2018) and Google's BERT (2018) showed big gains on language benchmarks. GPT-2 (2019) wrote surprisingly fluent paragraphs, and OpenAI initially released it in stages citing misuse worries. In 2020 researchers at OpenAI reported scaling laws, finding that performance improved smoothly and predictably with more data, compute and parameters. GPT-3 (2020), with 175 billion parameters, could perform new tasks from a few examples in its prompt, without retraining.",
    "The approach spread beyond words. In late 2020 DeepMind's AlphaFold 2 predicted protein structures at near-experimental accuracy in the CASP14 competition, a landmark for science. Vision transformers, OpenAI's CLIP and DALL-E (2021), and code tools such as Codex and GitHub Copilot extended the pattern to images and programming. In 2021 Stanford researchers coined the term 'foundation models' for such broadly reusable systems.",
    "Critics raised flags. A 2021 paper by Emily Bender, Timnit Gebru and colleagues warned about environmental costs, biased training data and the risk of mistaking fluent text for understanding. Debates grew over whether scale alone would lead to real reasoning. By the end of 2021, researchers had the models; the public had barely noticed. That was about to change."
  ],
  whatChanged: "The transformer plus scale made a single pretrained model adaptable to many tasks, launching the foundation-model paradigm.",
  keyIdeas: ["Self-attention and the transformer", "Pretraining then fine-tuning", "Scaling laws", "In-context (few-shot) learning", "Foundation models across text, images, proteins and code"],
  mood: "Scaling fever",
  sources: [
    { t: "Attention Is All You Need (arXiv)", u: "https://arxiv.org/abs/1706.03762", k: "paper" },
    { t: "Scaling Laws for Neural Language Models (arXiv)", u: "https://arxiv.org/abs/2001.08361", k: "paper" },
    { t: "Language Models are Few-Shot Learners (arXiv)", u: "https://arxiv.org/abs/2005.14165", k: "paper" },
    { t: "Transformer (deep learning architecture) (Wikipedia)", u: "https://en.wikipedia.org/wiki/Transformer_(deep_learning_architecture)", k: "wiki" }
  ]
},
{
  id: "generative", checked: "2026-12", name: "The Generative Boom", start: 2022, end: 2023,
  tagline: "AI that writes, draws and chats reaches hundreds of millions of people almost overnight.",
  color: "#3d9bf0",
  story: [
    "In 2022 generative AI left the lab. Image generators such as DALL-E 2, Midjourney and the open Stable Diffusion (August 2022) turned text prompts into pictures, using diffusion models that gradually remove noise. Artists and photographers split between excitement and alarm, and lawsuits over training data followed.",
    "Then on 30 November 2022, OpenAI released ChatGPT, a chatbot based on a GPT-3.5 model tuned with human feedback (RLHF) to follow instructions politely. Reports suggested it reached about 100 million monthly active users within roughly two months (a UBS estimate), among the fastest consumer adoptions ever. Students, programmers and office workers used it overnight, and schools and employers scrambled to set rules. Competitors followed: Anthropic's Claude and Google's Bard in early 2023, Meta's Llama models, and Microsoft's Bing chat.",
    "GPT-4 arrived in March 2023, accepting images and scoring well on many professional exams. Meta's Llama (2023) and Mistral's models made capable open-weight alternatives available to researchers and companies. NVIDIA's data-center GPUs became the world's most sought-after hardware. At the same time people met a flaw up close: hallucination, in which models state plausible falsehoods confidently.",
    "Society responded quickly. An open letter in March 2023 called for a pause on the largest training runs, and many scientists, including Geoffrey Hinton after leaving Google in May 2023, spoke publicly about risks. The UK hosted the AI Safety Summit in November 2023, the US issued an executive order in October, and the EU reached political agreement on its AI Act in December. Hollywood writers and actors struck partly over AI. Debate raged over jobs, copyright, misinformation and who controls the technology.",
    "What began as a research curiosity had become a general-purpose consumer product, and attention turned to making these systems reason and act."
  ],
  whatChanged: "Generative AI went mainstream, and governments, creators and companies began wrestling with its consequences.",
  keyIdeas: ["Diffusion image generation", "Chatbots tuned with human feedback (RLHF)", "Open-weight models", "Hallucination", "First wave of AI regulation and safety summits"],
  mood: "Euphoria and alarm",
  sources: [
    { t: "ChatGPT (Wikipedia)", u: "https://en.wikipedia.org/wiki/ChatGPT", k: "wiki" },
    { t: "Stable Diffusion (Wikipedia)", u: "https://en.wikipedia.org/wiki/Stable_Diffusion", k: "wiki" },
    { t: "GPT-4 (Wikipedia)", u: "https://en.wikipedia.org/wiki/GPT-4", k: "wiki" },
    { t: "Stanford AI Index", u: "https://aiindex.stanford.edu/", k: "data" }
  ]
},
{
  id: "agentic", checked: "2026-12", name: "Reasoning & Agents", start: 2024, end: 2026,
  tagline: "Models learn to think before answering and start taking actions on our behalf.",
  color: "#1fc7d8",
  story: [
    "From 2024 the focus shifted from chat to reasoning and action. In September 2024 OpenAI released o1, a model trained with reinforcement learning to spend extra time working through problems step by step before answering, and other labs followed with their own reasoning models. In January 2025 China's DeepSeek released an open-weights reasoning model, R1, that rivaled leading systems at far lower reported training cost, jolting markets and the debate over compute and export controls. Spending more compute at answer time, not only at training time, became a second axis of progress.",
    "Models also became multimodal and agentic. GPT-4o (2024) handled voice, images and text together, and long-context models could read whole books or codebases. Anthropic introduced the Model Context Protocol in November 2024, an open standard for connecting models to tools and data, and added a computer-use capability in which a model operates a screen like a person. Coding assistants evolved from autocomplete into agents that read repositories, run tests and propose changes, and many developers adopted them for daily work.",
    "AI also moved deeper into science. DeepMind's AlphaFold 3 extended structure prediction in 2024, and the 2024 Nobel Prizes honored AI-related work: Geoffrey Hinton and John Hopfield in Physics, and Demis Hassabis and John Jumper, with David Baker, in Chemistry. In 2025, reasoning models were reported to reach gold-medal level on International Mathematical Olympiad problems.",
    "Open questions remained sharp. Agents still make errors and can be tricked, for example by prompt injection, so reliability and security limit autonomy. Benchmarks saturate quickly, making real progress hard to measure. The EU's AI Act began phased application, the US and China competed over chips and policy, and concerns about energy use, jobs and misuse grew. Claims about 2026 capabilities are still being tested and debated, so treat any single snapshot cautiously.",
    "This chapter is unfinished: whether it leads to broadly capable assistants, or to another plateau, is the subject of the open questions in the Futures section."
  ],
  whatChanged: "AI moved from answering questions to reasoning through problems and taking multi-step actions with tools.",
  keyIdeas: ["Reasoning models and test-time compute", "Tool use and the Model Context Protocol", "Computer-use agents and coding agents", "Open-weight competition (DeepSeek, Llama and others)", "AI as a scientific tool (AlphaFold)"],
  mood: "Acceleration with open questions",
  sources: [
    { t: "OpenAI o1 (Wikipedia)", u: "https://en.wikipedia.org/wiki/OpenAI_o1", k: "wiki" },
    { t: "Model Context Protocol (Anthropic)", u: "https://www.anthropic.com/news/model-context-protocol", k: "official" },
    { t: "Stanford AI Index", u: "https://aiindex.stanford.edu/", k: "data" },
    { t: "The Nobel Prize in Chemistry 2024", u: "https://www.nobelprize.org/prizes/chemistry/2024/summary/", k: "official" }
  ]
}
);
