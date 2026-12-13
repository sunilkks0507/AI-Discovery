(globalThis.AI = globalThis.AI || {}); AI.concepts = AI.concepts || [];
AI.concepts.push(
{
  id: "what-is-ai", checked: "2026-12", name: "What is AI?", group: "Foundations", level: 1, era: "birth", year: 1956,
  eli5: "AI is the effort to make computers do things that normally take human thinking, like recognizing a face, understanding speech, or playing a game well.",
  analogy: "Think of 'AI' like the word 'vehicle'. It does not name one machine; it names a whole family, from bicycles to rockets. In the same way, a chess program, a spam filter and a chatbot are all 'AI', built in very different ways.",
  explain: [
    "There is no single agreed definition of AI, and that is part of its story. The term 'artificial intelligence' was proposed by John McCarthy and colleagues for a 1956 summer workshop at Dartmouth College. They guessed that every feature of learning or intelligence could, in principle, be described precisely enough for a machine to simulate it.",
    "A useful way to sort definitions is by two questions. Does the system think or merely act? And does it aim to copy humans or to do the best possible thing? Russell and Norvig's textbook organizes the field this way and favors the 'rational agent' view: an AI is something that perceives its situation and picks actions likely to achieve its goals.",
    "AI has been built in two broad ways. The older way writes down rules and knowledge by hand (symbolic AI). The newer, dominant way lets the computer find patterns in lots of examples (machine learning, and especially deep learning). Modern chatbots, image generators and recommendation systems come from this second family.",
    "People also split AI by ambition. 'Narrow' AI does one job very well, such as translating text. 'General' AI would flexibly handle almost any intellectual task; nobody has agreed proof that this exists yet. A running joke in the field, sometimes called the AI effect, is that once a trick works and becomes ordinary, people stop calling it AI."
  ],
  steps: ["Pick a goal (win a game, label a photo, answer a question).", "Give the machine a way to sense its situation (data, pixels, text).", "Give it a method to choose actions or outputs (rules, search, or a learned model).", "Measure how well it does and improve it."],
  whyItMatters: "AI now touches search, translation, medicine, software, science and creative work. Knowing what the word covers helps you separate real capabilities from marketing and from science fiction.",
  limits: "Today's systems are powerful but uneven: they can fail in surprising ways, reflect biases in their data, and do not clearly 'understand' the way people do. Whether they reason or only imitate is still debated.",
  misconceptions: ["Myth: AI means robots. Reality: most AI is software with no body at all.", "Myth: AI is one technology. Reality: it is a toolbox, from hand-written rules to giant neural networks."],
  related: ["machine-learning", "symbolic-ai", "turing-test", "deep-learning"],
  people: ["john-mccarthy", "alan-turing", "marvin-minsky", "stuart-russell", "peter-norvig"],
  sources: [{ t: "Artificial intelligence", u: "https://en.wikipedia.org/wiki/Artificial_intelligence", k: "wiki" }, { t: "Dartmouth workshop", u: "https://en.wikipedia.org/wiki/Dartmouth_workshop", k: "wiki" }, { t: "Artificial Intelligence: A Modern Approach (Russell & Norvig)", u: "https://aima.cs.berkeley.edu/", k: "book" }],
  learnMore: [{ t: "Google ML Crash Course", u: "https://developers.google.com/machine-learning/crash-course", k: "course" }, { t: "Stanford AI Index", u: "https://aiindex.stanford.edu/", k: "data" }, { t: "AI effect (Wikipedia)", u: "https://en.wikipedia.org/wiki/AI_effect", k: "wiki" }]
},
{
  id: "turing-test", checked: "2026-12", name: "The Turing Test", group: "Foundations", level: 1, era: "birth", year: 1950,
  eli5: "A game where a person chats with an unseen partner and has to guess whether it is a human or a machine. If the machine can't be told apart, it passes.",
  analogy: "It is like a blind taste test. Instead of arguing about what 'thinking' really is, you hide the source and ask whether anyone can tell the difference from the outside.",
  explain: [
    "In 1950 Alan Turing published 'Computing Machinery and Intelligence'. He noticed that the question 'Can machines think?' is slippery because we do not agree on what 'think' means. So he proposed swapping it for a practical game, which he called the imitation game.",
    "In his setup, a human judge types questions to two hidden players, one human and one machine, and must decide which is which. If the judge cannot reliably tell, the machine has shown behavior we would find hard to deny is intelligent. Turing predicted that machines would eventually play this well and argued against many objections to the idea.",
    "The test is about behavior, not inner experience. Critics such as the philosopher John Searle, with his 'Chinese room' thought experiment, argued that producing the right answers does not prove real understanding. Others point out that a clever program can win by tricks such as dodging questions or mimicking typos.",
    "Programs like ELIZA (1966) fooled some people briefly, and various chatbot contests have claimed 'passes' under loose rules. Large language models today can hold fluent conversations, which has made the original test feel both more relevant and less satisfying as a measure."
  ],
  steps: ["A judge chats by text with two hidden partners.", "One partner is a person, the other is a machine.", "The judge asks anything they like.", "If the judge can't reliably tell which is which, the machine passes."],
  whyItMatters: "It gave AI an early, concrete goal and started a lasting debate about how to judge machine intelligence by what it does.",
  limits: "It rewards imitation and conversation, not accuracy, reasoning or safety, and results depend heavily on the judge, the time limit and the rules.",
  misconceptions: ["Myth: A chatbot passed the Turing test once, so the matter is settled. Reality: claims depend on loose rules and short chats, and there is no single official test."],
  related: ["what-is-ai", "symbolic-ai", "evaluation-benchmarks"],
  people: ["alan-turing", "joseph-weizenbaum"],
  sources: [{ t: "Computing Machinery and Intelligence (Wikipedia)", u: "https://en.wikipedia.org/wiki/Computing_Machinery_and_Intelligence", k: "wiki" }, { t: "Turing test", u: "https://en.wikipedia.org/wiki/Turing_test", k: "wiki" }, { t: "Stanford Encyclopedia of Philosophy: The Turing Test", u: "https://plato.stanford.edu/entries/turing-test/", k: "article" }],
  learnMore: [{ t: "Chinese room argument", u: "https://en.wikipedia.org/wiki/Chinese_room", k: "wiki" }, { t: "ELIZA", u: "https://en.wikipedia.org/wiki/ELIZA", k: "wiki" }]
},
{
  id: "symbolic-ai", checked: "2026-12", name: "Symbolic AI (GOFAI)", group: "Foundations", level: 1, era: "golden", year: 1956,
  eli5: "Symbolic AI tries to make machines smart by giving them explicit rules and facts they can reason with, like a very careful rulebook.",
  analogy: "Imagine a cook who follows a recipe book to the letter. Every step is written down by a human, and the cook can explain exactly which line they followed. That is symbolic AI, as opposed to a cook who learned by tasting thousands of dishes.",
  explain: [
    "From the 1950s to the 1980s, most AI researchers believed thinking was largely symbol manipulation: words, logical statements and rules that a computer could shuffle around. Allen Newell and Herbert Simon's Logic Theorist (1956) proved theorems this way, and later programs solved puzzles, planned actions and parsed sentences.",
    "A symbolic system has two parts: a knowledge base of facts and rules (for example, 'all birds have wings; a robin is a bird') and an inference engine that combines them to reach new conclusions (a robin has wings). Because every step is explicit, you can inspect and explain the reasoning.",
    "This approach shines in clear, rule-bound worlds such as logic, algebra, scheduling and games. It struggles with fuzzy real-world things: telling a cat from a dog in a photo, or understanding slang. Writing enough rules by hand for the messy world turned out to be extremely hard, and rules break at the edges.",
    "The nickname 'GOFAI', or Good Old-Fashioned AI, was coined by philosopher John Haugeland. Symbolic ideas did not disappear: search, planning, databases and knowledge graphs remain in use, and many researchers now explore 'neuro-symbolic' systems that blend learning with rules."
  ],
  steps: ["Humans encode facts and rules as symbols.", "The program matches the current situation against the rules.", "It applies rules to derive new facts or choose an action.", "It repeats until a goal is reached or nothing more follows."],
  whyItMatters: "It dominated early AI, produced the first reasoning programs and expert systems, and still shapes how we think about planning, logic and explainability.",
  limits: "Hand-written rules are brittle, costly to maintain and cannot cover the endless exceptions of everyday life (the 'knowledge acquisition bottleneck').",
  misconceptions: ["Myth: Symbolic AI is dead. Reality: it is embedded in countless systems and is being combined with neural networks."],
  related: ["expert-systems", "knowledge-representation", "search-heuristics", "machine-learning"],
  people: ["allen-newell", "herbert-simon", "john-mccarthy", "marvin-minsky"],
  sources: [{ t: "Symbolic artificial intelligence", u: "https://en.wikipedia.org/wiki/Symbolic_artificial_intelligence", k: "wiki" }, { t: "Logic Theorist", u: "https://en.wikipedia.org/wiki/Logic_Theorist", k: "wiki" }],
  learnMore: [{ t: "Artificial Intelligence: A Modern Approach", u: "https://aima.cs.berkeley.edu/", k: "book" }, { t: "Neuro-symbolic AI", u: "https://en.wikipedia.org/wiki/Neuro-symbolic_AI", k: "wiki" }]
},
{
  id: "expert-systems", checked: "2026-12", name: "Expert Systems", group: "Foundations", level: 1, era: "expert", year: 1965,
  eli5: "An expert system is a program that packs the know-how of a human specialist, such as a doctor, into a few hundred if-then rules so it can give advice.",
  analogy: "It is like a very long flowchart written by interviewing the best mechanic in town. Ask it 'engine won't start' and it follows the flowchart a real expert would.",
  explain: [
    "In the 1960s and 70s researchers at Stanford built DENDRAL, which helped chemists work out molecular structures from instrument data, and MYCIN (early 1970s), which suggested antibiotics for blood infections. They showed that deep, narrow knowledge could beat general cleverness.",
    "An expert system has a knowledge base of if-then rules gathered from human experts, an inference engine that chains them together, and often an explanation facility that shows why it reached a conclusion. MYCIN also attached certainty numbers to its rules so it could handle uncertainty.",
    "In the 1980s the idea became a business. Digital Equipment Corporation's XCON (also called R1) configured computer orders and was reported to save the company large sums. Companies rushed to build expert systems, and special Lisp machines were sold to run them. Japan's Fifth Generation project added to the excitement.",
    "The boom faded. Systems were expensive to build, hard to update when knowledge changed, and fragile outside their narrow area. Disappointment helped trigger the second AI winter in the late 1980s. Rule engines still thrive quietly in tax software, insurance and tools that need auditable decisions."
  ],
  steps: ["Interview human experts and write their knowledge as if-then rules.", "Store the rules in a knowledge base.", "Ask the user questions or read data about the case.", "Chain the matching rules to reach a conclusion and explain it."],
  whyItMatters: "Expert systems were AI's first big commercial success and showed the value, and the cost, of capturing human expertise in software.",
  limits: "They are brittle, cannot learn on their own, and the effort to collect and maintain rules (the knowledge bottleneck) grows quickly.",
  misconceptions: ["Myth: Expert systems were useless. Reality: some saved real money, and their rule-based descendants still run in many industries."],
  related: ["symbolic-ai", "knowledge-representation", "machine-learning"],
  people: ["edward-feigenbaum", "edward-shortliffe", "bruce-buchanan"],
  sources: [{ t: "Expert system", u: "https://en.wikipedia.org/wiki/Expert_system", k: "wiki" }, { t: "MYCIN", u: "https://en.wikipedia.org/wiki/Mycin", k: "wiki" }, { t: "Dendral", u: "https://en.wikipedia.org/wiki/Dendral", k: "wiki" }],
  learnMore: [{ t: "Xcon (R1)", u: "https://en.wikipedia.org/wiki/Xcon", k: "wiki" }, { t: "AI winter", u: "https://en.wikipedia.org/wiki/AI_winter", k: "wiki" }]
},
{
  id: "search-heuristics", checked: "2026-12", name: "Search & Heuristics", group: "Foundations", level: 1, era: "golden", year: 1968,
  eli5: "Search means trying possible moves one after another to find a path to a goal; a heuristic is a smart hunch that tells the computer which paths look promising.",
  analogy: "Finding your way through a maze is search. A heuristic is like knowing the exit is roughly north, so you try northward corridors first instead of wandering everywhere.",
  explain: [
    "Many problems can be pictured as a map of states connected by moves: the squares of a puzzle, the junctions of a road network, the positions of a game. Solving the problem means finding a path from the start state to a goal state.",
    "The simplest methods are blind. Breadth-first search explores everything one step away, then two steps, and is sure to find the shortest path in steps. Depth-first search dives down one branch before backing up, using little memory. Both can drown in options, because the number of paths explodes as the map grows.",
    "A heuristic is an estimate of how far a state is from the goal, such as straight-line distance on a road map. The A* algorithm (Hart, Nilsson and Raphael, 1968) adds the cost already traveled to the heuristic estimate and always expands the most promising state. If the estimate never overshoots the true distance, A* is guaranteed to find a best path.",
    "Search powers route planning, puzzle solvers, robot motion planning and game AI. Even modern systems like AlphaGo combine learned judgment with tree search, so these old ideas are still alive."
  ],
  steps: ["Describe states, moves and the goal.", "Keep a list of states waiting to be explored.", "Pick the most promising one using the heuristic.", "Expand it into its next states and repeat until the goal appears."],
  whyItMatters: "Search is the backbone of classical AI and of navigation, planning and game-playing software.",
  limits: "The number of possibilities can grow explosively; a poor heuristic wastes time and a heuristic that overestimates can lose the best answer.",
  misconceptions: ["Myth: Search just tries everything. Reality: the art is in pruning, using heuristics to skip most of the map."],
  related: ["game-playing-minimax", "symbolic-ai", "reinforcement-learning"],
  people: ["peter-hart", "nils-nilsson", "bertram-raphael", "herbert-simon"],
  sources: [{ t: "A* search algorithm", u: "https://en.wikipedia.org/wiki/A*_search_algorithm", k: "wiki" }, { t: "Heuristic (computer science)", u: "https://en.wikipedia.org/wiki/Heuristic_(computer_science)", k: "wiki" }, { t: "Artificial Intelligence: A Modern Approach", u: "https://aima.cs.berkeley.edu/", k: "book" }],
  learnMore: [{ t: "Introduction to A* (Red Blob Games)", u: "https://www.redblobgames.com/pathfinding/a-star/introduction.html", k: "article" }, { t: "Search algorithm", u: "https://en.wikipedia.org/wiki/Search_algorithm", k: "wiki" }]
},
{
  id: "game-playing-minimax", checked: "2026-12", name: "Game Playing & Minimax", group: "Reasoning & Agents", level: 2, era: "golden", year: 1950, viz: "minimax",
  eli5: "To play a two-player game well, imagine your move, your opponent's best reply, your reply to that, and so on, then choose the move that looks best even if your opponent plays perfectly.",
  analogy: "It is like a chess player thinking 'if I go here, she goes there, then I go there...' but doing it for every option, assuming the opponent is always at her sharpest.",
  explain: [
    "A game can be drawn as a tree. The current position is the root, each legal move is a branch, and the positions after moves are new nodes. At the bottom (or at a chosen depth) we score positions: high numbers are good for you, low numbers good for your opponent.",
    "Minimax works backward. At your turns, pick the child with the highest score (you maximize). At your opponent's turns, assume they pick the lowest (they minimize). Passing those values up the tree tells you the best guaranteed outcome and which first move reaches it. The idea traces to John von Neumann's 1928 work on games and was applied to computer chess by Claude Shannon in 1950.",
    "Trees get huge: chess has roughly 30-40 legal moves per position. Alpha-beta pruning skips branches that cannot change the final decision, often letting a program search about twice as deep with the same effort. Add a hand-crafted scoring function (material, king safety) and fast hardware and you get programs like IBM's Deep Blue, which beat world champion Garry Kasparov in 1997.",
    "Go was too branching for this approach, which is why AlphaGo (2016) used learned networks and Monte Carlo tree search instead. Minimax still underlies many simple game AIs and ideas in planning and security."
  ],
  steps: ["Build the tree of future positions to some depth.", "Score the leaf positions with an evaluation function.", "On your turn choose the maximum; on the opponent's turn assume the minimum.", "Pass values up to the root and play the best move; prune hopeless branches."],
  whyItMatters: "It was the first principled recipe for machine game-playing and led to chess programs that out-played the best humans.",
  limits: "It assumes a perfect opponent, needs a good scoring function, and breaks down when the tree is too wide (Go) or when hidden information (poker) is involved.",
  misconceptions: ["Myth: Deep Blue 'thought' like a human grandmaster. Reality: it relied on very fast brute-force search with a human-designed evaluation."],
  related: ["search-heuristics", "alphago-mcts", "reinforcement-learning"],
  people: ["john-von-neumann", "claude-shannon", "arthur-samuel", "murray-campbell", "garry-kasparov"],
  sources: [{ t: "Minimax", u: "https://en.wikipedia.org/wiki/Minimax", k: "wiki" }, { t: "Alpha-beta pruning", u: "https://en.wikipedia.org/wiki/Alpha%E2%80%93beta_pruning", k: "wiki" }, { t: "AI and Play, Part 1 (Computer History Museum)", u: "https://computerhistory.org/blog/ai-and-play-part-1-how-games-have-driven-two-schools-of-ai-research/", k: "museum" }, { t: "Deep Blue (chess computer)", u: "https://en.wikipedia.org/wiki/Deep_Blue_(chess_computer)", k: "wiki" }],
  learnMore: [{ t: "Artificial Intelligence: A Modern Approach", u: "https://aima.cs.berkeley.edu/", k: "book" }, { t: "Computer Chess (Computer History Museum)", u: "https://www.computerhistory.org/chess/", k: "museum" }]
},
{
  id: "knowledge-representation", checked: "2026-12", name: "Knowledge Representation", group: "Foundations", level: 2, era: "golden", year: 1960,
  eli5: "Knowledge representation is the art of writing down facts about the world in a form a computer can use to reason, like a well-organized filing system for ideas.",
  analogy: "A road map is not the land, but it stores just the facts you need for travel in a form you can use. Knowledge representation builds such maps for ideas: what exists, how things relate, and what follows from what.",
  explain: [
    "To reason about the world, a program needs a way to hold facts. Early AI researchers tried several formats. Logic writes statements like 'Every human is mortal; Socrates is human', and a prover can derive 'Socrates is mortal'. Semantic networks draw concepts as nodes linked by relations (a canary IS-A bird, a bird HAS wings). Frames bundle typical properties of a thing, like a slot-filled form for 'restaurant'.",
    "Each choice trades expressiveness against speed. Rich logics can say almost anything but may be slow or even impossible to fully compute. Simpler structures are quick but limited. This tension is a central theme in the field.",
    "Hard problems keep showing up. Common sense is vast: we know that dropped glasses fall and break, that people eat dinner in the evening. The Cyc project, begun by Douglas Lenat in the 1980s, tried to enter millions of such facts by hand. Handling exceptions (most birds fly, but penguins don't) also needs special care.",
    "The idea lives on in knowledge graphs, such as those behind search engines and Wikidata, in ontologies used in medicine, and in efforts to give language models reliable facts to check."
  ],
  steps: ["Decide what objects and relations matter in the domain.", "Choose a format (logic, graph, frames, rules).", "Fill it with facts, by hand or by extraction from text.", "Run inference to answer questions or draw new conclusions."],
  whyItMatters: "Reasoning needs knowledge, and how we store it decides what a system can figure out and how fast.",
  limits: "Collecting and maintaining knowledge by hand is slow, common sense is enormous, and rigid formats struggle with ambiguity and exceptions.",
  misconceptions: ["Myth: Neural networks made knowledge representation obsolete. Reality: knowledge graphs and structured data are still widely used, often alongside neural models."],
  related: ["symbolic-ai", "expert-systems", "rag"],
  people: ["douglas-lenat", "marvin-minsky", "john-mccarthy", "ross-quillian"],
  sources: [{ t: "Knowledge representation and reasoning", u: "https://en.wikipedia.org/wiki/Knowledge_representation_and_reasoning", k: "wiki" }, { t: "Semantic network", u: "https://en.wikipedia.org/wiki/Semantic_network", k: "wiki" }, { t: "Cyc", u: "https://en.wikipedia.org/wiki/Cyc", k: "wiki" }],
  learnMore: [{ t: "Knowledge graph", u: "https://en.wikipedia.org/wiki/Knowledge_graph", k: "wiki" }, { t: "Artificial Intelligence: A Modern Approach", u: "https://aima.cs.berkeley.edu/", k: "book" }]
},
{
  id: "machine-learning", checked: "2026-12", name: "Machine Learning", group: "Learning", level: 1, era: "winter2", year: 1959,
  eli5: "Instead of telling a computer every rule, you show it lots of examples and let it figure out the rules itself.",
  analogy: "Teaching a child to spot dogs: you do not list the rules of dogginess. You point at many dogs and non-dogs until the child just gets it. Machine learning does the same with data.",
  explain: [
    "Classical programming goes: rules plus data in, answers out. Machine learning flips it: data plus answers in, rules out. The computer discovers a pattern, called a model, that it can then apply to new cases. Arthur Samuel's checkers program in the late 1950s, which improved by playing itself, is a famous early example, and he is credited with popularizing the term.",
    "The ingredients are always similar. You choose a model with adjustable knobs (parameters), a way to measure how wrong it is (a loss function), and a procedure to nudge the knobs to reduce the error (such as gradient descent). Training means repeating this over the examples.",
    "The real goal is generalization: doing well on data the model has never seen. A model that merely memorizes its training examples is useless in practice, so people hold back a test set to check honestly.",
    "Machine learning comes in flavors based on the feedback available: supervised (labeled answers), unsupervised (no labels), and reinforcement (rewards). Deep learning is a powerful family within machine learning, and today's large language models are trained this way."
  ],
  steps: ["Collect data (and labels if you have them).", "Choose a model and a loss to measure its errors.", "Train: adjust parameters to reduce the loss on the training data.", "Test on unseen data, then deploy and monitor."],
  whyItMatters: "It lets software handle messy tasks, such as speech, images and recommendations, that nobody could write rules for.",
  limits: "It needs good data, inherits that data's biases, can fail when the world changes, and its decisions can be hard to explain.",
  misconceptions: ["Myth: ML models understand what they learn. Reality: they find statistical patterns that work on similar data, which may or may not match human understanding."],
  related: ["supervised-learning", "unsupervised-learning", "reinforcement-learning", "overfitting", "deep-learning"],
  people: ["arthur-samuel", "tom-mitchell", "vladimir-vapnik", "leslie-valiant"],
  sources: [{ t: "Machine learning", u: "https://en.wikipedia.org/wiki/Machine_learning", k: "wiki" }, { t: "Arthur Samuel (computer scientist)", u: "https://en.wikipedia.org/wiki/Arthur_Samuel_(computer_scientist)", k: "wiki" }, { t: "The Elements of Statistical Learning (Hastie, Tibshirani, Friedman)", u: "https://hastie.su.domains/ElemStatLearn/", k: "book" }],
  learnMore: [{ t: "Google ML Crash Course", u: "https://developers.google.com/machine-learning/crash-course", k: "course" }, { t: "scikit-learn user guide", u: "https://scikit-learn.org/stable/user_guide.html", k: "article" }, { t: "An Introduction to Statistical Learning", u: "https://www.statlearning.com/", k: "book" }]
},
{
  id: "supervised-learning", checked: "2026-12", name: "Supervised Learning", group: "Learning", level: 1, era: "winter2", year: 1990,
  eli5: "Learning from flashcards: the computer sees many examples with the right answers attached, and learns to give the right answer for new ones.",
  analogy: "A student studies a stack of past exam questions with the answer key. Later, on a new exam, they use what they learned to answer questions they have not seen.",
  explain: [
    "In supervised learning every training example comes with a label: this email is spam, this house sold for a certain price, this photo shows a cat. The model's job is to learn a mapping from the input (the features) to the label.",
    "There are two main kinds of task. Classification predicts a category (spam or not, which digit). Regression predicts a number (price, temperature). The same ideas of loss, training and testing apply to both.",
    "Training means comparing the model's guess with the true label, measuring the error with a loss function, and adjusting the model to do slightly better, repeating over thousands or millions of examples. To check honesty, we keep some labeled data aside and score the model on it.",
    "Most commercial machine learning is supervised: spam filters, credit scoring, medical image classifiers, speech recognition. The big catch is labels. Getting thousands of correctly labeled examples can be slow and expensive, and mistaken labels teach mistakes. ImageNet, with its millions of human-labeled images, is the classic example of that labeling effort paying off."
  ],
  steps: ["Gather inputs with correct labels.", "Split into training and test sets.", "Train the model to match labels on the training set.", "Evaluate on the test set before using it."],
  whyItMatters: "It is the workhorse of practical AI, behind most systems that sort, score, predict or recognize.",
  limits: "Needs lots of labeled data, can be fooled when real-world data differs from training data, and bakes in label bias.",
  misconceptions: ["Myth: More data always fixes everything. Reality: wrong, biased or unrepresentative labels can make more data worse."],
  related: ["machine-learning", "unsupervised-learning", "loss-function", "overfitting"],
  people: ["vladimir-vapnik", "fei-fei-li", "leo-breiman"],
  sources: [{ t: "Supervised learning", u: "https://en.wikipedia.org/wiki/Supervised_learning", k: "wiki" }, { t: "ImageNet", u: "https://en.wikipedia.org/wiki/ImageNet", k: "wiki" }, { t: "scikit-learn: Supervised learning", u: "https://scikit-learn.org/stable/supervised_learning.html", k: "article" }],
  learnMore: [{ t: "Google ML Crash Course", u: "https://developers.google.com/machine-learning/crash-course", k: "course" }, { t: "An Introduction to Statistical Learning", u: "https://www.statlearning.com/", k: "book" }]
},
{
  id: "unsupervised-learning", checked: "2026-12", name: "Unsupervised Learning", group: "Learning", level: 1, era: "winter2", year: 1990,
  eli5: "The computer gets lots of examples with no answers and has to find interesting patterns or groups on its own.",
  analogy: "Dump a box of mixed buttons on a table and ask a child to sort them. Nobody says what the categories are, yet the child makes piles by color, size and shape.",
  explain: [
    "Without labels there is no answer key. Instead the algorithm looks for structure in the data itself. The most common jobs are clustering (finding natural groups, as in k-means), dimensionality reduction (squeezing many features into a few that keep the main information, as in PCA), and density estimation (learning what typical data looks like so odd cases stand out).",
    "Businesses use clustering to group customers with similar habits; scientists use it to explore gene or galaxy data; security teams use anomaly detection to spot unusual activity. Because nobody supplies the truth, judging the result takes human interpretation.",
    "A powerful variation is self-supervised learning, where the data supplies its own labels. For example, hide a word in a sentence and ask the model to guess it. Large language models are trained this way, which is why unsupervised ideas matter even more today than the name suggests.",
    "Unsupervised learning matters because unlabeled data is plentiful while labels are scarce. Many researchers, including Yann LeCun, have argued that learning mostly from unlabeled data is a key to more capable AI."
  ],
  steps: ["Collect unlabeled data.", "Choose what kind of structure to look for (groups, directions, anomalies).", "Run the algorithm to find that structure.", "Inspect and interpret the discovered patterns."],
  whyItMatters: "It unlocks huge unlabeled datasets and underlies exploration, compression and the pretraining of modern models.",
  limits: "Results can be ambiguous: there may be many valid groupings, and the algorithm cannot tell you which one is meaningful.",
  misconceptions: ["Myth: The machine finds the 'true' categories. Reality: the groups depend on your features and algorithm choices, so humans must judge them."],
  related: ["k-means-clustering", "dimensionality-reduction", "autoencoders", "supervised-learning"],
  people: ["geoffrey-hinton", "yann-lecun", "karl-pearson"],
  sources: [{ t: "Unsupervised learning", u: "https://en.wikipedia.org/wiki/Unsupervised_learning", k: "wiki" }, { t: "Synced: Yann LeCun cake analogy 2.0", u: "https://syncedreview.com/2019/02/22/yann-lecun-cake-analogy-2-0/", k: "news" }, { t: "scikit-learn: Unsupervised learning", u: "https://scikit-learn.org/stable/unsupervised_learning.html", k: "article" }],
  learnMore: [{ t: "Self-supervised learning", u: "https://en.wikipedia.org/wiki/Self-supervised_learning", k: "wiki" }, { t: "An Introduction to Statistical Learning", u: "https://www.statlearning.com/", k: "book" }]
},
{
  id: "reinforcement-learning", checked: "2026-12", name: "Reinforcement Learning", group: "Learning", level: 2, era: "winter2", year: 1989, viz: "rl-gridworld",
  eli5: "A computer learns by trial and error, getting a reward when it does something good and nothing or a penalty when it does something bad.",
  analogy: "Training a puppy with treats. The puppy is never told the exact steps; it tries things, and behaviors that earn treats become more common.",
  explain: [
    "In reinforcement learning (RL) an agent lives in an environment. At each step it sees the situation (state), picks an action, and gets back a reward and a new situation. Its goal is to choose actions that maximize total reward over time, not just the next step.",
    "The hard part is credit assignment: when you win a game after 100 moves, which moves deserve the credit? RL methods estimate the long-term value of states or actions. Q-learning, introduced by Chris Watkins in 1989, keeps a table of how good each action is in each state and updates it from experience.",
    "The agent must also balance exploration (trying new things) with exploitation (repeating what works). Richard Sutton and Andrew Barto's textbook is the standard introduction to the field.",
    "Landmarks include TD-Gammon (1992), which learned strong backgammon by self-play, DeepMind's DQN playing Atari games from pixels (2015), and AlphaGo (2016). RL is also used in robotics, recommendation tuning and in fine-tuning language models with human feedback (RLHF)."
  ],
  steps: ["The agent observes the current state.", "It chooses an action (sometimes exploring on purpose).", "The environment returns a reward and a new state.", "The agent updates its estimates and repeats."],
  whyItMatters: "It is the main framework for teaching machines to make sequences of decisions, from game play to robot control.",
  limits: "It often needs enormous amounts of trial and error, rewards are hard to design, and agents can exploit loopholes in the reward ('reward hacking').",
  misconceptions: ["Myth: RL agents know the rules of the world. Reality: many learn purely from reward signals and can discover unintended shortcuts."],
  related: ["machine-learning", "deep-rl", "alphago-mcts", "rlhf"],
  people: ["richard-sutton", "andrew-barto", "christopher-watkins", "gerald-tesauro", "david-silver"],
  sources: [{ t: "Reinforcement Learning: An Introduction (Sutton & Barto)", u: "http://incompleteideas.net/book/the-book-2nd.html", k: "book" }, { t: "Reinforcement learning", u: "https://en.wikipedia.org/wiki/Reinforcement_learning", k: "wiki" }, { t: "Human-level control through deep reinforcement learning (Nature, 2015)", u: "https://doi.org/10.1038/nature14236", k: "paper" }],
  learnMore: [{ t: "Spinning Up in Deep RL (OpenAI)", u: "https://spinningup.openai.com/", k: "course" }, { t: "Q-learning", u: "https://en.wikipedia.org/wiki/Q-learning", k: "wiki" }]
}
);
