(globalThis.AI = globalThis.AI || {}); AI.concepts = AI.concepts || [];
AI.concepts.push(
{
  id: "agi-asi", checked: "2026-12", name: "AGI and Superintelligence", group: "Safety & Society", level: 2, era: "agentic", year: 2007,
  eli5: "AGI means an AI that can learn and do almost any thinking job a person can. Superintelligence would be far smarter than the best humans. Nobody agrees on when, or whether, either will arrive.",
  analogy: "Today's AI is like a set of brilliant specialists who each shine at some tasks. AGI would be one all-rounder who can pick up any new job. Superintelligence would be an all-rounder beyond any human expert.",
  explain: [
    "'Artificial general intelligence' was popularised in the early 2000s, notably through a 2007 book edited by Ben Goertzel and Cassio Pennachin, with Shane Legg credited for suggesting the term, to separate the original goal of human-level, flexible intelligence from narrow AI that does one task. There is no single agreed definition. Some define it by economic work (systems outperforming humans at most valuable tasks), others by cognitive breadth, learning efficiency or autonomy. A 2023 Google DeepMind paper proposed 'Levels of AGI' ranking systems by performance and generality; Microsoft researchers titled a 2023 GPT-4 study 'Sparks of Artificial General Intelligence', which was contested.",
    "Superintelligence, discussed by I. J. Good (1965, the 'intelligence explosion') and Nick Bostrom (2014 book), means intellect greatly exceeding human performance in nearly all domains. Whether self-improving AI could rapidly escalate is debated.",
    "Views diverge sharply. Some lab leaders and researchers expect AGI-like systems within years to a decade or two and emphasise preparation. Others, including prominent scientists such as Yann LeCun and Gary Marcus, argue current approaches lack key ingredients like robust world models, reasoning and planning, and that timelines are overstated. Forecasting surveys of researchers show wide spread in estimates, and forecasts have often been wrong in both directions.",
    "Why it matters: definitions drive policy, investment and risk assessment. A fair approach is to track concrete capabilities and evaluations rather than the label."
  ],
  steps: ["Define what counts (tasks, breadth, autonomy).", "Measure systems on broad evaluations.", "Track progress and failure modes.", "Debate and plan governance accordingly."],
  whyItMatters: "AGI is the stated goal of several leading labs and shapes safety research, regulation and public debate about the future of work.",
  limits: "There is no consensus definition or test, and timelines are deeply uncertain.",
  misconceptions: ["Myth: AGI means a conscious, human-like robot. Reality: the term usually concerns capability, not consciousness or body.", "Myth: Experts all agree it is near (or impossible). Reality: expert opinion is split."],
  related: ["alignment", "scaling-laws", "emergent-abilities", "world-models", "ai-evaluation-agents", "ai-regulation"], people: ["shane-legg", "ben-goertzel", "nick-bostrom", "yann-lecun", "irving-good"],
  sources: [{ t: "Levels of AGI: Operationalizing Progress on the Path to AGI", u: "https://arxiv.org/abs/2311.02462", k: "paper" }, { t: "Sparks of Artificial General Intelligence: Early experiments with GPT-4", u: "https://arxiv.org/abs/2303.12712", k: "paper" }, { t: "Artificial general intelligence, Wikipedia", u: "https://en.wikipedia.org/wiki/Artificial_general_intelligence", k: "wiki" }],
  learnMore: [{ t: "Superintelligence (Bostrom), Wikipedia", u: "https://en.wikipedia.org/wiki/Superintelligence:_Paths,_Dangers,_Strategies", k: "wiki" }, { t: "Stanford AI Index Report", u: "https://aiindex.stanford.edu/report/", k: "data" }]
},
{
  id: "ai-coding-assistants", checked: "2026-12", name: "AI Coding Assistants", group: "Reasoning & Agents", level: 1, era: "agentic", year: 2021,
  eli5: "An AI coding assistant is like a helper that finishes your code as you type, explains errors, and can even build whole features while you supervise.",
  analogy: "Like pair programming with a very fast, well-read partner who has seen millions of code examples. They suggest the next line, but you still decide whether it is right.",
  explain: [
    "Code is text with strict rules, which suits language models trained on public code. OpenAI's Codex (2021), described in 'Evaluating Large Language Models Trained on Code', powered GitHub Copilot's technical preview that year, offering autocomplete suggestions inside editors. Other tools followed: Amazon's CodeWhisperer, Google's Gemini Code Assist, open models such as Code Llama and StarCoder, and AI-native editors.",
    "Capabilities grew from line completion to chat, explaining and refactoring code, writing tests, and in 2024-2025 to agentic modes where the tool reads a repository, edits several files, runs tests and commands, and iterates on failures. Benchmarks such as HumanEval (short functions) and SWE-bench (resolving real GitHub issues) track progress; scores on SWE-bench rose quickly across 2024-2025, though benchmark results do not equal real-world productivity.",
    "Evidence on productivity is mixed. Early controlled studies reported faster completion on some tasks, while other work found smaller gains or even slowdowns for experienced developers on complex codebases, and concerns about subtly buggy or insecure code. Developers still must review, test and understand what ships.",
    "Issues include licensing of training code, security of suggested code, over-reliance for learners, and how teams manage AI-generated changes. 'Vibe coding', accepting generated code with little review, is popular for prototypes but risky for production."
  ],
  steps: ["Provide context (open files, repository, instructions).", "The model proposes code, edits or commands.", "Run tests and review the changes.", "Iterate with feedback until it works."],
  whyItMatters: "Software is one of the first fields where AI helps with real professional work daily, and it is a testbed for agents.",
  limits: "Plausible but wrong or insecure code, weaker on large or novel systems, and reviewing costs time.",
  misconceptions: ["Myth: AI will instantly replace programmers. Reality: it changes the work toward specifying, reviewing and testing; the net effect is still being studied."],
  related: ["agents-tool-use", "reasoning-models", "ai-evaluation-agents", "hallucination", "fine-tuning"], people: ["mark-chen", "wojciech-zaremba", "thomas-dohmke"],
  sources: [{ t: "Evaluating Large Language Models Trained on Code (Codex)", u: "https://arxiv.org/abs/2107.03374", k: "paper" }, { t: "SWE-bench: Can Language Models Resolve Real-World GitHub Issues?", u: "https://arxiv.org/abs/2310.06770", k: "paper" }, { t: "GitHub Copilot, Wikipedia", u: "https://en.wikipedia.org/wiki/GitHub_Copilot", k: "wiki" }],
  learnMore: [{ t: "SWE-bench website", u: "https://www.swebench.com/", k: "official" }, { t: "Karpathy: Software 2.0", u: "https://karpathy.medium.com/software-2-0-a64152b37c35", k: "article" }],
  confidence: "medium"
},
{
  id: "robotics-embodied-ai", checked: "2026-12", name: "Robotics and Embodied AI", group: "Reasoning & Agents", level: 2, era: "agentic", year: 2022,
  eli5: "Embodied AI puts a smart model into a body, like a robot arm or walking robot, so it can see, move and handle real objects.",
  analogy: "Reading about riding a bike is not riding a bike. Embodied AI is the leap from knowing facts to acting skillfully in the messy physical world.",
  explain: [
    "Classic robots followed carefully programmed routines in controlled factories. The goal now is robots that learn general skills and cope with surprises. The real world is hard for AI: physics is unforgiving, sensors are noisy, mistakes can break things, and data is scarce because each trial takes real time.",
    "Several threads converge. Deep reinforcement learning and simulation teach locomotion and manipulation, then 'sim-to-real' transfer carries skills to hardware (OpenAI's Rubik's-cube hand, ETH Zurich legged robots). Language and vision models give robots common sense: Google's SayCan (2022) used a language model to plan which feasible actions to take, and RT-2 (2023) showed a vision-language model fine-tuned on robot data could output actions directly. Large collaborative datasets such as Open X-Embodiment (2023) pooled data from many robots, and 'robot foundation models' from companies and labs such as Physical Intelligence and Google DeepMind aim at general policies. Humanoid robot efforts expanded in 2024-2026, though demos often overstate what works reliably.",
    "Teleoperation and imitation learning, where humans demonstrate tasks, remain a main data source. World models and video prediction may provide cheaper practice.",
    "Open problems: reliability, speed, safety around people, cost, and the vast variety of homes and workplaces. Progress is real but slower and less uniform than in software, a pattern often called Moravec's paradox, that what is easy for people (movement) is hard for machines."
  ],
  steps: ["Sense the world with cameras and other sensors.", "A learned policy or model chooses an action.", "Motors execute; sensors report the result.", "Learn from demonstrations, simulation and real attempts."],
  whyItMatters: "It extends AI from screens to physical work in logistics, manufacturing, care and exploration.",
  limits: "Data scarcity, safety, reliability and cost; lab demos do not guarantee dependable deployment.",
  misconceptions: ["Myth: A humanoid video means robots are ready for homes. Reality: demos are often curated or remote-controlled, and everyday reliability is far harder."],
  related: ["deep-rl", "world-models", "multimodal-models", "synthetic-data", "reinforcement-learning"], people: ["pieter-abbeel", "sergey-levine", "chelsea-finn", "rodney-brooks", "hans-moravec"],
  sources: [{ t: "RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control", u: "https://arxiv.org/abs/2307.15818", k: "paper" }, { t: "Do As I Can, Not As I Say: Grounding Language in Robotic Affordances (SayCan)", u: "https://arxiv.org/abs/2204.01691", k: "paper" }, { t: "Moravec's paradox, Wikipedia", u: "https://en.wikipedia.org/wiki/Moravec%27s_paradox", k: "wiki" }],
  learnMore: [{ t: "Google DeepMind: Robotics research", u: "https://deepmind.google/discover/blog/", k: "official" }, { t: "Hugging Face LeRobot", u: "https://github.com/huggingface/lerobot", k: "official" }],
  confidence: "medium"
},
{
  id: "ai-for-science", checked: "2026-12", name: "AI for Science", group: "Safety & Society", level: 2, era: "agentic", year: 2020,
  eli5: "Scientists use AI to find patterns and predictions that would take humans years, like working out the shapes of proteins or spotting new materials.",
  analogy: "Telescopes and microscopes extended what scientists could see. AI is a new instrument that extends what they can compute, sift and guess.",
  explain: [
    "Science often meets problems with huge search spaces: possible protein shapes, molecules, materials, weather patterns. Machine learning can learn from data to predict outcomes quickly, then guide which experiments to run.",
    "The flagship example is AlphaFold. In 2020, DeepMind's AlphaFold 2 predicted protein 3D structures from amino-acid sequences at accuracy comparable to experiments in the CASP14 assessment, and the 2021 Nature paper by Jumper and colleagues described it. DeepMind and EMBL-EBI released predicted structures for hundreds of millions of proteins in a free database. The 2024 Nobel Prize in Chemistry recognised David Baker for computational protein design and Demis Hassabis and John Jumper for protein structure prediction. Other examples: machine-learned weather forecasting (such as GraphCast), materials discovery, fusion plasma control, drug discovery pipelines, and AI helping mathematicians find proofs or counterexamples.",
    "In 2025, labs promoted 'AI co-scientist' and research-agent systems that propose hypotheses and read literature, with reports of useful ideas but also needing expert validation; treat sweeping claims carefully.",
    "Cautions: predictions are not experiments, models can fail outside their training data, biased or incomplete datasets mislead, and reproducibility matters. The best results pair AI speed with human insight and lab confirmation."
  ],
  steps: ["Gather experimental or simulated data.", "Train a model to predict the property of interest.", "Use it to screen candidates or suggest experiments.", "Validate in the lab or by independent checks."],
  whyItMatters: "It may speed discovery in medicine, climate, energy and basic science, with AlphaFold the clearest proven success.",
  limits: "Models need good data, can be confidently wrong in new regimes, and do not replace experimental validation.",
  misconceptions: ["Myth: AlphaFold solved biology. Reality: it predicts static structures well but does not by itself explain function, dynamics or drug effects."],
  related: ["deep-learning", "transformer", "agents-tool-use", "reinforcement-learning", "synthetic-data"], people: ["demis-hassabis", "john-jumper", "david-baker", "pushmeet-kohli"],
  sources: [{ t: "Highly accurate protein structure prediction with AlphaFold (Nature)", u: "https://doi.org/10.1038/s41586-021-03819-2", k: "paper" }, { t: "The Nobel Prize in Chemistry 2024", u: "https://www.nobelprize.org/prizes/chemistry/2024/summary/", k: "official" }],
  learnMore: [{ t: "AlphaFold Protein Structure Database (EMBL-EBI)", u: "https://alphafold.ebi.ac.uk/", k: "official" }, { t: "Google DeepMind: AlphaFold", u: "https://deepmind.google/science/alphafold/", k: "official" }]
},
{
  id: "state-space-models", checked: "2026-12", name: "State-Space Models and Mamba", group: "Neural Nets", level: 3, era: "agentic", year: 2021,
  eli5: "State-space models read text with a compact running memory instead of looking back at everything, which can make very long inputs cheaper to process.",
  analogy: "A Transformer is like re-reading the whole book for every new sentence. A state-space model is like keeping a short, constantly updated summary in your head as you read.",
  explain: [
    "Self-attention cost grows with the square of sequence length, which is painful for very long inputs. Recurrent networks are cheap per step but were hard to train and forgot things. State-space models (SSMs) revisit the idea with maths from control theory: a hidden state is updated step by step by a linear rule, giving cost that grows only linearly with length.",
    "The S4 model (Gu, Goel and Ré, 2021) showed that carefully structured state matrices could capture very long-range patterns and be trained efficiently in parallel as a convolution. Mamba (Gu and Dao, December 2023) made the state update depend on the current input ('selective' SSM), letting the model decide what to remember or ignore, and used a hardware-aware algorithm. Mamba reported language-modelling quality competitive with similarly sized Transformers and faster inference on long sequences.",
    "Research since has favoured hybrids that mix attention layers with SSM layers (examples include Jamba from AI21 Labs, and further Mamba-style variants), since attention remains better at precise recall of details from earlier text, while SSMs are efficient at carrying a summary.",
    "Status: Transformers still dominate frontier models, but efficient sequence models are an active area, with potential for long-context, audio, genomics and on-device use."
  ],
  steps: ["Keep a fixed-size hidden state.", "For each new token, update the state using learned rules (selecting what to keep).", "Produce the output from the state.", "Optionally combine with attention layers in a hybrid."],
  whyItMatters: "It offers an alternative to quadratic attention, promising cheaper long-sequence processing.",
  limits: "Fixed-size memory can lose exact details; at the largest scales Transformers and hybrids remain the main choice.",
  misconceptions: ["Myth: Mamba has replaced Transformers. Reality: it is a promising alternative and component, but Transformers still lead at the frontier."],
  related: ["transformer", "recurrent-networks", "long-context", "self-attention", "flash-attention"], people: ["albert-gu", "tri-dao", "christopher-re"],
  sources: [{ t: "Mamba: Linear-Time Sequence Modeling with Selective State Spaces", u: "https://arxiv.org/abs/2312.00752", k: "paper" }, { t: "Efficiently Modeling Long Sequences with Structured State Spaces (S4)", u: "https://arxiv.org/abs/2111.00396", k: "paper" }],
  learnMore: [{ t: "Hugging Face: Mamba docs", u: "https://huggingface.co/docs/transformers/model_doc/mamba", k: "official" }, { t: "Stanford CS336", u: "https://stanford-cs336.github.io/spring2025/", k: "course" }]
},
{
  id: "ai-chips-tpus", checked: "2026-12", name: "AI Chips and TPUs", group: "Hardware & Data", level: 2, era: "transformer", year: 2015,
  eli5: "AI runs on special computer chips built to do huge amounts of simple maths at the same time. GPUs and Google's TPUs are the best known.",
  analogy: "A regular CPU is a master chef who prepares one complicated dish at a time. An AI chip is a giant kitchen with thousands of cooks all chopping vegetables at once, perfect for the repetitive work neural networks need.",
  explain: [
    "Neural networks are mostly giant matrix multiplications, which can run in parallel. Graphics processing units (GPUs), designed for video games, turned out to be well suited; NVIDIA's CUDA software ecosystem made them programmable for AI, and AlexNet's 2012 win used GPUs. Newer GPUs add 'tensor cores' and lower-precision number formats for speed, and high-bandwidth memory (HBM) feeds data quickly, because moving data is often the bottleneck.",
    "Google began using its own Tensor Processing Units (TPUs) in data centres around 2015 and described the first generation in a 2017 paper, built to run neural-network matrix maths efficiently with systolic arrays. Cloud TPUs became available later and Google trains its own models on them. Other custom designs include Amazon's Trainium and Inferentia, Microsoft's Maia, Meta's MTIA, and startups' wafer-scale or dataflow chips such as Cerebras and Groq.",
    "Training the largest models links thousands of chips with fast networks, so interconnect, memory and software matter as much as raw speed. Supply is constrained by advanced manufacturing, concentrated at a few firms such as TSMC, which has made chips a subject of geopolitics and export controls.",
    "Progress comes from better chips and better algorithms, such as FlashAttention and quantization, which squeeze more from the same hardware."
  ],
  steps: ["Model maths is expressed as large matrix operations.", "Chips run thousands of operations in parallel in low precision.", "Fast memory and networks keep the chips supplied with data.", "Software compilers map the model onto the hardware."],
  whyItMatters: "Compute is a main ingredient of AI progress, and chip supply shapes who can build frontier systems.",
  limits: "High cost, power demand, supply constraints and software lock-in.",
  misconceptions: ["Myth: Only NVIDIA chips can run AI. Reality: TPUs and other accelerators run major models too, though NVIDIA's software ecosystem is dominant."],
  related: ["gpu-computing", "scaling-laws", "flash-attention", "quantization", "data-centers-energy"], people: ["jensen-huang", "norman-jouppi", "jeff-dean"],
  sources: [{ t: "In-Datacenter Performance Analysis of a Tensor Processing Unit", u: "https://arxiv.org/abs/1704.04760", k: "paper" }, { t: "Tensor Processing Unit, Wikipedia", u: "https://en.wikipedia.org/wiki/Tensor_Processing_Unit", k: "wiki" }],
  learnMore: [{ t: "Google Cloud: TPU documentation", u: "https://cloud.google.com/tpu/docs/intro-to-tpu", k: "official" }, { t: "Stanford AI Index Report", u: "https://aiindex.stanford.edu/report/", k: "data" }]
},
{
  id: "data-centers-energy", checked: "2026-12", name: "Data Centers and AI Energy Use", group: "Hardware & Data", level: 1, era: "agentic", year: 2019,
  eli5: "Training and running AI takes a lot of electricity in giant warehouses of computers called data centers, and demand is growing fast.",
  analogy: "Each question to an AI is a tiny bit of work, but billions of questions plus the huge one-off cost of training add up, like a city's worth of lights switched on in a warehouse.",
  explain: [
    "AI runs in data centers: buildings filled with servers, networking and cooling. Training a large model uses thousands of accelerators for weeks. In 2019, Strubell and colleagues drew attention to the carbon footprint of training language models. Later, as AI products reached hundreds of millions of users, inference (answering queries) became a large and recurring share of energy use.",
    "Estimates vary and are uncertain because companies disclose limited detail. The International Energy Agency's 2025 report 'Energy and AI' projected that global data-center electricity demand could roughly double by 2030, with AI a leading driver, while noting data centers remain a few percent of global electricity overall and are highly concentrated in certain regions. Utilities in some places face grid strain, and companies have announced new power deals including nuclear, gas and renewables. Data centers also use water for cooling, a local concern in dry regions.",
    "Efficiency is improving too: better chips, quantization, distillation, mixture-of-experts and smarter serving reduce the energy per answer. But demand growth, longer 'reasoning' outputs and agents running continuously can outpace it, an example of the rebound effect.",
    "Debate: critics emphasise emissions, water and local costs; others note AI could help optimise grids and discover materials. Per-query figures quoted in the media vary widely and depend on assumptions, so look for the method behind a number."
  ],
  steps: ["Servers with accelerators draw electrical power.", "Nearly all that power becomes heat, which cooling removes.", "Operators source electricity from the grid and contracts.", "Efficiency work lowers energy per task; growing use raises the total."],
  whyItMatters: "Energy and hardware supply may limit AI growth, and shape climate, grid and local-community debates.",
  limits: "Figures are uncertain due to limited disclosure, and forecasts vary widely.",
  misconceptions: ["Myth: One chatbot query uses as much energy as a car trip. Reality: per-query estimates are small and disputed, but total demand across billions of queries and training is substantial."],
  related: ["ai-chips-tpus", "scaling-laws", "quantization", "test-time-compute", "ai-regulation"], people: ["emma-strubell", "alex-de-vries"],
  sources: [{ t: "Energy and Policy Considerations for Deep Learning in NLP (Strubell et al.)", u: "https://arxiv.org/abs/1906.02243", k: "paper" }, { t: "IEA: Energy and AI", u: "https://www.iea.org/reports/energy-and-ai", k: "official" }],
  learnMore: [{ t: "Stanford AI Index Report", u: "https://aiindex.stanford.edu/report/", k: "data" }, { t: "Our World in Data: Energy", u: "https://ourworldindata.org/energy", k: "data" }],
  confidence: "medium"
},
{
  id: "ai-regulation", checked: "2026-12", name: "AI Regulation", group: "Safety & Society", level: 1, era: "agentic", year: 2021,
  eli5: "Governments are writing rules for AI, like safety checks and transparency requirements, to get the benefits while limiting harm.",
  analogy: "Cars, medicines and aircraft all became safer once rules, tests and licences arrived. AI regulation tries to do something similar, though AI changes faster and is harder to define.",
  explain: [
    "Approaches differ by region. The European Union's AI Act, which entered into force in August 2024 with obligations phasing in over the following years, takes a risk-based approach: some uses are banned (for example certain manipulative or social-scoring practices), 'high-risk' uses such as hiring, education or critical infrastructure face requirements, and general-purpose AI models face transparency and, for the most capable, systemic-risk duties. Details and timelines have been debated and adjusted, so check current official sources.",
    "The United States has relied more on sector regulators, state laws and executive actions, which shifted between administrations: a 2023 executive order on AI safety was rescinded in January 2025. NIST published a voluntary AI Risk Management Framework. China has issued rules on recommendation algorithms, deepfakes and generative AI services. The UK hosted the 2023 AI Safety Summit, producing the Bletchley Declaration, and several countries created AI safety or security institutes to evaluate frontier models. International bodies such as the OECD and the UN, and standards such as ISO/IEC 42001, also play roles.",
    "Key debates: how to balance innovation and safety; whether to regulate by model capability or by use; how to treat open-weight models; liability and copyright for training data and outputs; protecting workers and privacy; and enforcement across borders. Industry groups often favour lighter rules; civil society groups often press for stronger protections.",
    "This area moves quickly. Treat any summary as a snapshot and consult primary texts."
  ],
  steps: ["Classify the AI use by risk.", "Set requirements (testing, transparency, human oversight).", "Assign responsibility to developers and deployers.", "Enforce with audits, fines and standards."],
  whyItMatters: "Rules determine who may deploy what, how risks are managed, and who is accountable when AI causes harm.",
  limits: "Laws lag technology, definitions are hard, and rules differ across jurisdictions.",
  misconceptions: ["Myth: AI is unregulated everywhere. Reality: existing laws on privacy, discrimination and consumer protection already apply, and AI-specific rules are emerging."],
  related: ["alignment", "red-teaming", "open-weights", "agi-asi", "data-centers-energy", "hallucination"], people: ["margrethe-vestager", "gina-raimondo"],
  sources: [{ t: "EU Artificial Intelligence Act, official explorer", u: "https://artificialintelligenceact.eu/", k: "official", unverified: true }, { t: "NIST AI Risk Management Framework", u: "https://www.nist.gov/itl/ai-risk-management-framework", k: "official", unverified: true }, { t: "Regulation of artificial intelligence, Wikipedia", u: "https://en.wikipedia.org/wiki/Regulation_of_artificial_intelligence", k: "wiki", unverified: true }],
  learnMore: [{ t: "OECD AI Policy Observatory", u: "https://oecd.ai/", k: "official" }, { t: "Stanford HAI AI Index Report 2025", u: "https://hai.stanford.edu/ai-index/2025-ai-index-report", k: "data" }],
  confidence: "medium"
},
{
  id: "ai-evaluation-agents", checked: "2026-12", name: "Evaluating AI Agents", group: "Reasoning & Agents", level: 3, era: "agentic", year: 2023,
  eli5: "To know whether an AI agent is any good, we give it real tasks, like fixing a bug or booking a trip, and check whether it truly finished the job.",
  analogy: "Testing a chatbot is like a quiz. Testing an agent is like a driving test: it must handle many steps, tools and surprises, and what counts is whether it arrives safely.",
  explain: [
    "Question-answer benchmarks such as multiple-choice exams do not capture an agent's ability to act over many steps. Agent benchmarks put the system in an environment and score the outcome. SWE-bench (2023) asks a model to resolve real GitHub issues in open-source repositories and checks with the project's tests. WebArena (2023) tests tasks on realistic websites; OSWorld tests general computer use; GAIA tests multi-step assistant questions needing browsing and tools; tau-bench (2024) tests customer-service style conversations with tools and policy rules and measures consistency across repeated tries.",
    "METR (2025) proposed measuring the 'time horizon': the length of tasks, in how long they take humans, that an AI can complete at a given reliability. They reported this horizon had been doubling roughly every seven months in recent years on their task suites, a trend others discuss with caveats about task selection.",
    "Challenges: benchmarks get saturated or contaminated if test data leaks into training; scoring open-ended outcomes is hard, so 'LLM-as-judge' graders are used, with their own biases; results vary with the scaffolding (prompts, tools, retries) around the model, so comparisons must hold it fixed; and success on a benchmark is not the same as reliability in the wild. Safety evaluations also test whether agents take harmful actions or resist oversight.",
    "Good practice: report cost and number of attempts, run multiple trials, inspect transcripts, include human baselines, and evaluate on your own tasks."
  ],
  steps: ["Define realistic tasks with an automatic or expert success check.", "Run the agent in a sandboxed environment with its tools.", "Score outcomes and repeat to measure consistency.", "Inspect failures, cost and safety, not just pass rate."],
  whyItMatters: "As agents take on real work, honest measurement is how we know what they can safely be trusted to do.",
  limits: "Benchmarks can be gamed or contaminated, scaffolding changes results, and tests rarely cover the messiness of real jobs.",
  misconceptions: ["Myth: A high leaderboard score means the agent is dependable. Reality: pass rates on one benchmark may not carry over, and reliability across repeated runs can be much lower."],
  related: ["agents-tool-use", "computer-use", "ai-coding-assistants", "evaluation-benchmarks", "reasoning-models", "alignment"], people: ["carlos-jimenez", "shunyu-yao", "beth-barnes"],
  sources: [{ t: "SWE-bench: Can Language Models Resolve Real-World GitHub Issues?", u: "https://arxiv.org/abs/2310.06770", k: "paper" }, { t: "WebArena: A Realistic Web Environment for Building Autonomous Agents", u: "https://arxiv.org/abs/2307.13854", k: "paper" }, { t: "Measuring AI Ability to Complete Long Tasks (METR)", u: "https://arxiv.org/abs/2503.14499", k: "paper" }],
  learnMore: [{ t: "tau-bench: Tool-Agent-User Interaction", u: "https://arxiv.org/abs/2406.12045", k: "paper" }, { t: "GAIA: a benchmark for General AI Assistants", u: "https://arxiv.org/abs/2311.12983", k: "paper" }, { t: "Judging LLM-as-a-Judge with MT-Bench", u: "https://arxiv.org/abs/2306.05685", k: "paper" }],
  confidence: "medium"
}
);
