(globalThis.AI = globalThis.AI || {}); AI.futures = AI.futures || [];
AI.futures.push(
{
  id: "do-llms-understand", checked: "2026-12", title: "Do large language models understand anything?", kind: "open-question",
  summary: "Language models write fluent, useful text, but experts disagree about whether this reflects real understanding, clever pattern matching, or something in between. The answer depends partly on what we mean by 'understand'.",
  eli5: "A chatbot can explain how rainbows work, but does it know what a rainbow is, or is it just very good at guessing the next word?",
  views: [
    { who: "Skeptics ('stochastic parrots')", claim: "Systems trained only on text learn statistical form, not meaning grounded in the world, so fluency can mislead us into assuming understanding." },
    { who: "Emergent-understanding camp", claim: "To predict text well, a model must build internal models of the things text describes; evidence from probing studies hints at such structure." },
    { who: "Deflationary or pragmatic view", claim: "'Understanding' comes in degrees; ask what a system can reliably do and where it breaks, rather than settling the word." },
    { who: "Embodiment advocates", claim: "Real understanding needs interaction with the physical world, so text-only models will stay limited." }
  ],
  whatToWatch: ["Studies that look inside models for world representations", "Tests with novel problems unlikely to appear in training data", "Whether multimodal and embodied training changes the picture"],
  sources: [
    { t: "On the Dangers of Stochastic Parrots (ACM)", u: "https://doi.org/10.1145/3442188.3445922", k: "paper" },
    { t: "Sparks of Artificial General Intelligence: Early experiments with GPT-4 (arXiv)", u: "https://arxiv.org/abs/2303.12712", k: "paper" },
    { t: "Chinese room (Wikipedia)", u: "https://en.wikipedia.org/wiki/Chinese_room", k: "wiki" }
  ]
},
{
  id: "scaling-vs-new-ideas", checked: "2026-12", title: "Will scale be enough, or do we need new ideas?", kind: "open-question",
  summary: "Performance has improved predictably as models, data and compute grew, yet whether that trend continues to broad human-level ability is disputed.",
  eli5: "If we keep making AI bigger and feeding it more, will it just keep getting smarter, or will it need a different kind of recipe?",
  views: [
    { who: "Scaling optimists", claim: "Scaling laws show steady gains, and rich capabilities have emerged from scale; Rich Sutton's 'bitter lesson' argues general methods plus compute beat hand-built cleverness." },
    { who: "Architecture-and-ideas camp", claim: "Current designs lack ingredients such as robust planning, memory or learning from few examples, so new algorithms are needed (views associated with researchers such as Yann LeCun and Francois Chollet)." },
    { who: "Hybrid and neuro-symbolic researchers", claim: "Combining neural networks with explicit reasoning or tools is the better path; Gary Marcus is a prominent advocate." },
    { who: "Recent mixed view", claim: "Pretraining returns may be slowing, but new axes such as reasoning-time compute and reinforcement learning give fresh headroom." }
  ],
  whatToWatch: ["Whether gains per dollar continue", "Success of reasoning-focused training", "Results on benchmarks designed to resist memorization"],
  sources: [
    { t: "Scaling Laws for Neural Language Models (arXiv)", u: "https://arxiv.org/abs/2001.08361", k: "paper" },
    { t: "The Bitter Lesson (Rich Sutton)", u: "http://www.incompleteideas.net/IncIdeas/BitterLesson.html", k: "article" },
    { t: "Deep Learning: A Critical Appraisal (arXiv)", u: "https://arxiv.org/abs/1801.00631", k: "paper" }
  ]
},
{
  id: "reasoning-reliability", checked: "2026-12", title: "Reasoning and reliability", kind: "frontier",
  summary: "Models now produce long chains of reasoning and solve hard math and coding problems, but still make confident errors and hallucinate. Making them dependably correct is a central challenge.",
  eli5: "AI can solve tricky puzzles but sometimes confidently gets simple things wrong. How do we make it trustworthy?",
  views: [
    { who: "Reasoning-training proponents", claim: "Reinforcement learning on checkable problems, with extra thinking time, produces genuine gains in multi-step reasoning." },
    { who: "Skeptics of 'reasoning' labels", claim: "Written reasoning steps may not reflect what the model actually computes, and performance can fall apart on small changes to a problem." },
    { who: "Verification-first approach", claim: "Pair models with tools, proof checkers and test suites so answers can be checked rather than trusted." },
    { who: "Calibration researchers", claim: "The key is for models to know and say when they are unsure, not only to be right more often." }
  ],
  whatToWatch: ["Error rates on long multi-step tasks", "Faithfulness of shown reasoning", "Hallucination rates in real deployments"],
  sources: [
    { t: "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models (arXiv)", u: "https://arxiv.org/abs/2201.11903", k: "paper" },
    { t: "Hallucination (artificial intelligence) (Wikipedia)", u: "https://en.wikipedia.org/wiki/Hallucination_(artificial_intelligence)", k: "wiki", unverified: true },
    { t: "OpenAI o1 (Wikipedia)", u: "https://en.wikipedia.org/wiki/OpenAI_o1", k: "wiki", unverified: true }
  ]
},
{
  id: "agi-definitions-timelines", checked: "2026-12", title: "What is AGI, and when might it arrive?", kind: "forecast-debate",
  summary: "Artificial general intelligence has no agreed definition, and forecasts range from a few years to many decades to possibly never. Much of the argument is about the definition.",
  eli5: "Everyone talks about 'human-level AI', but nobody agrees what it means or when it will happen, if ever.",
  views: [
    { who: "Near-term forecasters", claim: "Some lab leaders and researchers argue rapid progress could yield broadly human-level systems within years to a decade or so." },
    { who: "Long-timeline researchers", claim: "Many academics expect that key missing abilities will take decades; surveys of AI researchers show wide disagreement and large uncertainty." },
    { who: "Definition skeptics", claim: "'General intelligence' is not a single threshold; progress is uneven, and the concept may mislead (Chollet proposes measuring skill-acquisition efficiency)." },
    { who: "Economic definitions", claim: "Define it by tasks of economic value that systems can do, which can be measured regardless of philosophy." }
  ],
  whatToWatch: ["How labs define their own milestones", "Expert survey results over time", "Performance on novel-task benchmarks"],
  sources: [
    { t: "Artificial general intelligence (Wikipedia)", u: "https://en.wikipedia.org/wiki/Artificial_general_intelligence", k: "wiki", unverified: true },
    { t: "On the Measure of Intelligence (arXiv)", u: "https://arxiv.org/abs/1911.01547", k: "paper" },
    { t: "Technological singularity (Wikipedia)", u: "https://en.wikipedia.org/wiki/Technological_singularity", k: "wiki", unverified: true }
  ]
},
{
  id: "alignment-control", checked: "2026-12", title: "Alignment and control of advanced AI", kind: "open-question",
  summary: "How do we make sure increasingly capable systems reliably pursue what people intend? Researchers disagree on how hard and how urgent this is.",
  eli5: "If AI gets very powerful, how do we make sure it does what we truly want, not just what we literally said?",
  views: [
    { who: "Catastrophic-risk researchers", claim: "Highly capable systems could pursue goals at odds with human interests and be hard to correct, so safety research must come first; many signed public statements calling AI extinction risk a global priority." },
    { who: "Present-harms researchers", claim: "Focus on concrete current problems such as bias, surveillance and labor impacts; speculative risks can distract from them." },
    { who: "Empirical-alignment labs", claim: "Methods such as RLHF, constitutional AI and red-teaming make models steadily safer, and should be scaled and tested." },
    { who: "Skeptics of doom", claim: "Intelligence does not imply dangerous goals, and risk estimates lack evidence (views from some prominent researchers)." }
  ],
  whatToWatch: ["Evidence of models deceiving evaluators", "Progress on scalable oversight", "Third-party safety evaluations"],
  sources: [
    { t: "Concrete Problems in AI Safety (arXiv)", u: "https://arxiv.org/abs/1606.06565", k: "paper" },
    { t: "Constitutional AI: Harmlessness from AI Feedback (arXiv)", u: "https://arxiv.org/abs/2212.08073", k: "paper" },
    { t: "AI alignment (Wikipedia)", u: "https://en.wikipedia.org/wiki/AI_alignment", k: "wiki", unverified: true }
  ]
},
{
  id: "interpretability", checked: "2026-12", title: "Opening the black box: interpretability", kind: "frontier",
  summary: "We can build powerful networks without understanding how they work inside. Interpretability research tries to read their internal workings the way neuroscientists study brains.",
  eli5: "AI is like a machine we grew rather than designed. Can we look inside and see why it said what it said?",
  views: [
    { who: "Mechanistic interpretability researchers", claim: "Networks contain discoverable features and circuits; tools such as sparse autoencoders have found interpretable features in large models." },
    { who: "Skeptics of scalability", claim: "Findings may not generalize or scale to frontier systems, and explanations can be incomplete or misleading." },
    { who: "Behavioral and black-box evaluators", claim: "Testing what models do is more practical and reliable than inspecting internals." },
    { who: "Safety community", claim: "Interpretability may be needed to detect hidden goals or deception that behavior tests miss." }
  ],
  whatToWatch: ["Whether feature discovery scales", "Use of interpretability in real safety audits", "Causal tests that edit internal features"],
  sources: [
    { t: "Scaling Monosemanticity (Anthropic)", u: "https://transformer-circuits.pub/2024/scaling-monosemanticity/", k: "article" },
    { t: "Mechanistic interpretability (Wikipedia)", u: "https://en.wikipedia.org/wiki/Mechanistic_interpretability", k: "wiki", unverified: true },
    { t: "Distill", u: "https://distill.pub/", k: "article", unverified: true }
  ]
},
{
  id: "data-compute-limits", checked: "2026-12", title: "Running out of data and compute?", kind: "open-question",
  summary: "Frontier models use a large share of high-quality public text, and training costs keep climbing. Whether supply of data, chips and money will constrain progress is debated.",
  eli5: "AI has read much of the internet already. What does it learn from next, and can we afford to keep making it bigger?",
  views: [
    { who: "Data-wall analysts", claim: "Estimates suggest the stock of quality human-written text could be fully used between roughly 2026 and 2032 at current growth rates (Epoch AI analysis, 2024 update)." },
    { who: "Synthetic-data optimists", claim: "Models can generate and verify new training data, especially in math and code, sidestepping the limit." },
    { who: "Multimodal and real-world data advocates", claim: "Video, audio, sensors and interaction offer vastly more data than text." },
    { who: "Efficiency researchers", claim: "Smarter training, such as compute-optimal scaling and distillation, can deliver more from less." }
  ],
  whatToWatch: ["Quality of models trained on synthetic data", "Chip supply and cost trends", "Data licensing and legal access"],
  sources: [
    { t: "Will we run out of data? (arXiv)", u: "https://arxiv.org/abs/2211.04325", k: "paper" },
    { t: "Training Compute-Optimal Large Language Models (arXiv)", u: "https://arxiv.org/abs/2203.15556", k: "paper" },
    { t: "Epoch AI", u: "https://epoch.ai/", k: "data" }
  ]
},
{
  id: "energy-environment", checked: "2026-12", title: "Energy and the environmental footprint", kind: "frontier",
  summary: "Training and running AI at scale needs large data centers and electricity. Estimates of the footprint and its trajectory vary widely.",
  eli5: "Thinking machines need lots of power. How much, and can we make it clean and efficient?",
  views: [
    { who: "Concerned analysts", claim: "Rapid data-center growth strains grids and may raise emissions and water use unless supply is clean." },
    { who: "Efficiency optimists", claim: "Hardware and algorithmic gains lower the energy per task, and AI may help optimize energy systems." },
    { who: "Rebound-effect observers", claim: "Efficiency often leads to more use overall, so total demand can still grow." },
    { who: "Context-setters", claim: "AI is still a small share of global electricity, though growing fast; comparisons with other sectors matter." }
  ],
  whatToWatch: ["Disclosure of real energy and water data", "Grid build-out and nuclear or renewable deals", "Efficiency of inference chips"],
  sources: [
    { t: "Energy and Policy Considerations for Deep Learning in NLP (arXiv)", u: "https://arxiv.org/abs/1906.02243", k: "paper" },
    { t: "Data center (Wikipedia)", u: "https://en.wikipedia.org/wiki/Data_center", k: "wiki", unverified: true },
    { t: "IEA: Energy and AI (executive summary)", u: "https://www.iea.org/reports/energy-and-ai/executive-summary", k: "official" },
    { t: "Stanford HAI AI Index Report 2025", u: "https://hai.stanford.edu/ai-index/2025-ai-index-report", k: "data" }
  ]
},
{
  id: "jobs-economy", checked: "2026-12", title: "Jobs, productivity and the economy", kind: "forecast-debate",
  summary: "Economists disagree about how AI will change work, wages and growth. History shows automation both destroys and creates jobs, but speed and breadth may differ this time.",
  eli5: "Will AI take jobs, create new ones, or change what jobs look like? Experts are not sure.",
  views: [
    { who: "Augmentation view", claim: "AI mostly assists workers and raises productivity, as past technologies did, with new roles appearing." },
    { who: "Displacement worriers", claim: "Because AI targets cognitive tasks, it could hit white-collar work broadly and quickly, widening inequality." },
    { who: "Task-based economists", claim: "Impact depends on which tasks are automated versus new tasks created; early studies show gains for less-experienced workers in some settings." },
    { who: "Skeptics of big effects", claim: "Adoption is slow and many tasks resist automation, so aggregate change may be modest for years." }
  ],
  whatToWatch: ["Measured productivity statistics", "Entry-level hiring trends", "Policy responses such as retraining"],
  sources: [
    { t: "Generative AI at Work (Brynjolfsson, Li, Raymond; arXiv)", u: "https://arxiv.org/pdf/2304.11771v2", k: "paper" },
    { t: "Technological unemployment (Wikipedia)", u: "https://en.wikipedia.org/wiki/Technological_unemployment", k: "wiki", unverified: true },
    { t: "Stanford HAI AI Index Report 2025", u: "https://hai.stanford.edu/ai-index/2025-ai-index-report", k: "data" },
    { t: "Our World in Data: Artificial Intelligence", u: "https://ourworldindata.org/artificial-intelligence", k: "data" }
  ]
},
{
  id: "ai-for-science", checked: "2026-12", title: "AI as a scientist", kind: "frontier",
  summary: "From AlphaFold's protein structures to materials and math, AI is accelerating discovery. Whether it can generate truly new scientific ideas is still debated.",
  eli5: "AI helps scientists find new medicines and materials. Could it one day make discoveries by itself?",
  views: [
    { who: "Accelerationists in science", claim: "AI tools will compress years of research into months, from drug design to weather forecasting." },
    { who: "Tool-not-scientist view", claim: "Systems excel at narrow prediction but experts still frame questions and interpret results." },
    { who: "Reproducibility cautions", claim: "Predictions need experimental validation, and models can reproduce biases or fabricate plausible-looking results." },
    { who: "Autonomous-lab proponents", claim: "Closed loops of AI proposing and robots testing experiments could automate parts of discovery." }
  ],
  whatToWatch: ["Validated drug and materials candidates", "Independent confirmations of AI-proposed results", "Math and theorem-proving progress"],
  sources: [
    { t: "AlphaFold (Wikipedia)", u: "https://en.wikipedia.org/wiki/AlphaFold", k: "wiki", unverified: true },
    { t: "The Nobel Prize in Chemistry 2024 (press release)", u: "https://www.nobelprize.org/prizes/chemistry/2024/press-release/", k: "official" },
    { t: "Google DeepMind", u: "https://deepmind.google/", k: "official" }
  ]
},
{
  id: "robotics-embodied", checked: "2026-12", title: "Robots and embodied AI", kind: "frontier",
  summary: "Language and image AI has leapt forward, but robots that handle messy real-world tasks lag behind. Researchers debate whether foundation-model methods can close the gap.",
  eli5: "AI can write essays but still struggles to fold laundry. Why is the physical world so hard?",
  views: [
    { who: "Foundation-model roboticists", claim: "Large models trained on many robots and tasks, plus simulation, will generalize like language models did." },
    { who: "Moravec's paradox followers", claim: "Perception and movement are hard because they took evolution much longer to build; expect slow progress." },
    { who: "Data-bottleneck view", claim: "Robot data is scarce and costly, unlike web text, so scale is the main obstacle." },
    { who: "Humanoid-form advocates and skeptics", claim: "Advocates expect general-purpose humanoids; skeptics think specialized machines will win on cost and reliability." }
  ],
  whatToWatch: ["Real-world success rates, not demos", "Cost of hardware", "Safe deployment around people"],
  sources: [
    { t: "Moravec's paradox (Wikipedia)", u: "https://en.wikipedia.org/wiki/Moravec%27s_paradox", k: "wiki" },
    { t: "Robotics (Wikipedia)", u: "https://en.wikipedia.org/wiki/Robotics", k: "wiki", unverified: true },
    { t: "Stanford HAI AI Index Report 2025", u: "https://hai.stanford.edu/ai-index/2025-ai-index-report", k: "data" }
  ]
},
{
  id: "open-vs-closed", checked: "2026-12", title: "Open versus closed models", kind: "open-question",
  summary: "Some developers release model weights for anyone to use; others keep them behind an API. The debate covers innovation, safety, competition and national security.",
  eli5: "Should the recipe for powerful AI be shared with everyone, or kept secret?",
  views: [
    { who: "Open-weights advocates", claim: "Openness spreads benefits, enables research and audits, and prevents a few firms from controlling AI." },
    { who: "Closed-model developers", claim: "Controlled access lets providers monitor misuse, enforce safeguards and update models." },
    { who: "Security-focused critics of openness", claim: "Released weights can be modified to remove safeguards and cannot be recalled." },
    { who: "Middle-ground view", claim: "Release decisions should depend on capability level, with evaluations before publishing." }
  ],
  whatToWatch: ["Capability gap between open and closed models", "Policy treatment of open weights", "Licenses and definitions of 'open'"],
  sources: [
    { t: "Open-source artificial intelligence (Wikipedia)", u: "https://en.wikipedia.org/wiki/Open-source_artificial_intelligence", k: "wiki", unverified: true },
    { t: "Large language model (Wikipedia)", u: "https://en.wikipedia.org/wiki/Large_language_model", k: "wiki", unverified: true },
    { t: "Stanford HAI AI Index Report 2025", u: "https://hai.stanford.edu/ai-index/2025-ai-index-report", k: "data" }
  ]
},
{
  id: "evaluation-benchmarks", checked: "2026-12", title: "Measuring AI: benchmarks and saturation", kind: "open-question",
  summary: "Benchmarks get solved or memorized quickly, and scores may not predict real-world usefulness. Better evaluation is a research problem in itself.",
  eli5: "AI keeps acing tests we make for it. Are the tests too easy, or is the AI learning the answers?",
  views: [
    { who: "Harder-benchmark builders", claim: "Create tougher, expert-written or private test sets to keep measuring progress." },
    { who: "Contamination worriers", claim: "Public test questions leak into training data, inflating scores." },
    { who: "Real-world evaluators", claim: "Judge by outcomes on realistic tasks, such as software issue resolution, or by human preference arenas." },
    { who: "Skeptics of single scores", claim: "Aggregate numbers hide uneven abilities; evaluation should be many-sided and transparent." }
  ],
  whatToWatch: ["New agentic and long-horizon evaluations", "Independent testing organizations", "Gaps between benchmark and field performance"],
  sources: [
    { t: "Measuring Massive Multitask Language Understanding (arXiv)", u: "https://arxiv.org/abs/2009.03300", k: "paper" },
    { t: "SWE-bench (arXiv)", u: "https://arxiv.org/abs/2310.06770", k: "paper" },
    { t: "Chatbot Arena (arXiv)", u: "https://arxiv.org/abs/2403.04132", k: "paper" }
  ]
},
{
  id: "creativity-copyright", checked: "2026-12", title: "Creativity, copyright and training data", kind: "open-question",
  summary: "Generative models learn from vast amounts of human work, raising questions about consent, payment and authorship. Courts and legislatures worldwide are still deciding.",
  eli5: "AI learned to draw and write by studying human art. Is that fair, and who owns what it makes?",
  views: [
    { who: "Creators and rights holders", claim: "Training on works without permission or payment is infringement and threatens livelihoods; many have sued AI companies." },
    { who: "AI developers", claim: "Learning from data is transformative, comparable to a person studying many works, and should count as fair use or similar exceptions." },
    { who: "Licensing-market proponents", claim: "Paid deals and opt-out mechanisms can let both sides benefit." },
    { who: "Authorship scholars", claim: "Debate whether purely machine-made output deserves copyright; some jurisdictions require human authorship." }
  ],
  whatToWatch: ["Court rulings in major lawsuits", "Licensing deals", "Provenance and watermark standards"],
  sources: [
    { t: "Generative artificial intelligence (Wikipedia)", u: "https://en.wikipedia.org/wiki/Generative_artificial_intelligence", k: "wiki", unverified: true },
    { t: "Regulation of artificial intelligence (Wikipedia)", u: "https://en.wikipedia.org/wiki/Regulation_of_artificial_intelligence", k: "wiki", unverified: true },
    { t: "U.S. Copyright Office: Artificial Intelligence", u: "https://www.copyright.gov/ai/", k: "official" }
  ]
},
{
  id: "world-models", checked: "2026-12", title: "World models and learning like animals", kind: "frontier",
  summary: "Some researchers think AI needs internal models of how the world works, learned from video and interaction, not only from text.",
  eli5: "A child learns that dropped things fall without reading about it. Can AI learn the way, by watching the world?",
  views: [
    { who: "World-model advocates (Yann LeCun and others)", claim: "Predicting abstract representations of the world from sensory data is key to planning and common sense; text-prediction alone is insufficient." },
    { who: "LLM-centric researchers", claim: "Language models already contain implicit world knowledge and may grow richer with multimodal training." },
    { who: "Simulation builders", claim: "Learned simulators, from video-generation models to game-world generators, can serve as training grounds for agents." },
    { who: "Skeptics of generated video as physics", claim: "Realistic-looking output does not guarantee that a model has learned correct physical laws." }
  ],
  whatToWatch: ["Planning performance of world-model agents", "Physical-consistency tests for video models", "Links with robotics"],
  sources: [
    { t: "World Models (arXiv)", u: "https://arxiv.org/abs/1803.10122", k: "paper" },
    { t: "Yann LeCun (Wikipedia)", u: "https://en.wikipedia.org/wiki/Yann_LeCun", k: "wiki", unverified: true },
    { t: "Google DeepMind", u: "https://deepmind.google/", k: "official" }
  ]
},
{
  id: "agents-autonomy-security", checked: "2026-12", title: "Autonomous agents: capability and security", kind: "frontier",
  summary: "Agents that browse, code and use software can do multi-step work, but they err, can be manipulated, and raise questions about oversight and liability.",
  eli5: "AI helpers that can click, buy and send emails for you are useful, but what if they make a mistake or get tricked?",
  views: [
    { who: "Agent enthusiasts", claim: "Task-completing agents will take on hours-long work, changing software engineering and office tasks." },
    { who: "Security researchers", claim: "Prompt injection, where hidden text in a page or email hijacks the agent, remains unsolved; agents with powerful permissions are risky." },
    { who: "Human-in-the-loop designers", claim: "Limit permissions, require approval for consequential actions and log everything." },
    { who: "Reliability skeptics", claim: "Small per-step error rates compound over long tasks, capping real autonomy for now." }
  ],
  whatToWatch: ["Success rates on long-horizon tasks", "Standards for tool access such as MCP", "Incidents involving agent misuse"],
  sources: [
    { t: "Model Context Protocol (Anthropic)", u: "https://www.anthropic.com/news/model-context-protocol", k: "official" },
    { t: "Prompt injection (Wikipedia)", u: "https://en.wikipedia.org/wiki/Prompt_injection", k: "wiki", unverified: true },
    { t: "Intelligent agent (Wikipedia)", u: "https://en.wikipedia.org/wiki/Intelligent_agent", k: "wiki", unverified: true }
  ]
},
{
  id: "regulation-geopolitics", checked: "2026-12", title: "Regulation and geopolitics", kind: "forecast-debate",
  summary: "Governments are choosing between binding rules, voluntary commitments and light-touch approaches, while competing over chips, talent and influence.",
  eli5: "Countries are deciding how to set rules for AI, and also racing each other to lead in it.",
  views: [
    { who: "Rules-based regulators (EU model)", claim: "Risk-tiered laws such as the EU AI Act protect rights and safety and give legal clarity." },
    { who: "Innovation-first advocates", claim: "Heavy rules slow progress and push firms elsewhere; prefer flexible, sector-specific oversight." },
    { who: "National-security framing", claim: "Export controls on advanced chips and strategic investment are needed to keep a lead; critics warn of fragmentation." },
    { who: "International-coordination supporters", claim: "Shared safety testing and summit processes are needed since risks cross borders." }
  ],
  whatToWatch: ["Enforcement of the EU AI Act", "Chip export-control changes", "International safety institute cooperation"],
  sources: [
    { t: "Artificial Intelligence Act (Wikipedia)", u: "https://en.wikipedia.org/wiki/Artificial_Intelligence_Act", k: "wiki", unverified: true },
    { t: "Regulation of artificial intelligence (Wikipedia)", u: "https://en.wikipedia.org/wiki/Regulation_of_artificial_intelligence", k: "wiki", unverified: true },
    { t: "OECD AI Policy Observatory", u: "https://oecd.ai/", k: "data" }
  ]
}
);
