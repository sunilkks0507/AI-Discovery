(globalThis.AI = globalThis.AI || {}); AI.concepts = AI.concepts || [];
AI.concepts.push(
{
  id: "decision-trees", checked: "2026-12", name: "Decision Trees", group: "Learning", level: 1, era: "winter2", year: 1986,
  eli5: "A decision tree is a flowchart of yes/no questions that leads to an answer, and the computer learns which questions to ask from data.",
  analogy: "The game Twenty Questions. Each smart question splits the possibilities, and after a handful you land on the answer.",
  explain: [
    "A tree starts at a root question about one feature, like 'Is the email longer than 200 words?'. Each answer sends you down a branch to another question, until you reach a leaf holding a prediction, such as 'spam' or 'not spam'. A human can read the whole thing, which is its great charm.",
    "To learn a tree, the algorithm tries possible questions and picks the one that makes the resulting groups as 'pure' as possible, meaning each group is mostly one class. Purity is measured with ideas like entropy (information gain, used in Ross Quinlan's ID3 and C4.5) or Gini impurity (used in the CART method of Breiman and colleagues). It then repeats inside each branch.",
    "Left alone, a tree keeps splitting until it memorizes the training data, which means overfitting. So trees are pruned, or limited in depth. Single trees are also unstable: tiny data changes can reshape them.",
    "That weakness led to ensembles. Random forests and gradient-boosted trees combine hundreds of trees and are among the best methods for tabular data, such as spreadsheets of customers or transactions."
  ],
  steps: ["Try each possible question on each feature.", "Pick the question that best separates the classes.", "Split the data and repeat inside each branch.", "Stop at a depth limit or when groups are pure; label the leaves."],
  whyItMatters: "Trees are easy to explain and handle mixed data well, and they are the building block of top-performing ensembles.",
  limits: "A single tree overfits and is unstable, and it draws only boxy, axis-aligned boundaries.",
  misconceptions: ["Myth: Trees are outdated. Reality: boosted trees often beat neural networks on tabular data."],
  related: ["ensemble-methods", "overfitting", "supervised-learning", "feature-engineering"],
  people: ["ross-quinlan", "leo-breiman", "jerome-friedman"],
  sources: [{ t: "Induction of decision trees (Quinlan, 1986)", u: "https://doi.org/10.1007/BF00116251", k: "paper" }, { t: "Decision tree learning", u: "https://en.wikipedia.org/wiki/Decision_tree_learning", k: "wiki" }, { t: "scikit-learn: Decision Trees", u: "https://scikit-learn.org/stable/modules/tree.html", k: "article" }],
  learnMore: [{ t: "A Visual Introduction to Machine Learning (R2D3)", u: "http://www.r2d3.us/visual-intro-to-machine-learning-part-1/", k: "article" }, { t: "An Introduction to Statistical Learning", u: "https://www.statlearning.com/", k: "book" }]
},
{
  id: "svm", checked: "2026-12", name: "Support Vector Machines", group: "Learning", level: 2, era: "winter2", year: 1995,
  eli5: "An SVM draws the dividing line between two groups so that it sits as far as possible from the closest examples on both sides.",
  analogy: "Laying a road between two villages. You do not want it hugging one village's fences; you want the widest possible buffer on both sides.",
  explain: [
    "Many lines could separate two classes. The support vector machine picks the one with the largest margin, the empty strip around the line. Only the points closest to the strip, called support vectors, matter; moving other points changes nothing. A wide margin tends to generalize better.",
    "Real data is rarely separable by a straight line. SVMs get around this with the 'kernel trick': implicitly map data into a higher-dimensional space where a flat boundary works, without ever computing the new coordinates. Popular kernels include polynomial and radial basis function (RBF).",
    "Vladimir Vapnik and Alexey Chervonenkis laid the theory in the 1960s-70s, and Corinna Cortes and Vapnik published the soft-margin SVM in 1995, which tolerates a few mistakes. For roughly a decade, SVMs were a dominant method, strong on small and medium datasets with solid mathematical guarantees.",
    "Deep learning overtook them on images and text as data and compute grew, since SVMs scale poorly to millions of examples. They remain handy for smaller, well-prepared datasets."
  ],
  steps: ["Find the boundary that separates the classes.", "Maximize the margin between the boundary and the nearest points.", "Allow a few violations using a soft-margin penalty.", "If needed, use a kernel to bend the boundary."],
  whyItMatters: "SVMs were the state of the art for years and introduced ideas (margins, kernels) that still shape ML thinking.",
  limits: "Training slows down on huge datasets, kernel and penalty choices need tuning, and probabilities are not natural outputs.",
  misconceptions: ["Myth: SVMs are neural networks. Reality: they are a distinct method built on margin maximization and kernels."],
  related: ["supervised-learning", "perceptron", "overfitting", "neural-network"],
  people: ["vladimir-vapnik", "corinna-cortes", "alexey-chervonenkis"],
  sources: [{ t: "Support-vector networks (Cortes & Vapnik, 1995)", u: "https://doi.org/10.1007/BF00994018", k: "paper" }, { t: "Support vector machine", u: "https://en.wikipedia.org/wiki/Support_vector_machine", k: "wiki" }, { t: "scikit-learn: SVMs", u: "https://scikit-learn.org/stable/modules/svm.html", k: "article" }],
  learnMore: [{ t: "Stanford CS229 lecture notes", u: "https://cs229.stanford.edu/", k: "course" }, { t: "Kernel method", u: "https://en.wikipedia.org/wiki/Kernel_method", k: "wiki" }]
},
{
  id: "bayesian-reasoning", checked: "2026-12", name: "Bayesian Reasoning", group: "Foundations", level: 2, era: "winter2", year: 1763,
  eli5: "Start with a best guess, then update it sensibly every time you see new evidence.",
  analogy: "A detective who suspects the butler at 30 percent. When a muddy footprint turns up that fits the butler's boots, the suspicion rises. Each clue shifts belief by exactly as much as it should.",
  explain: [
    "Bayes' rule, from Reverend Thomas Bayes (published after his death in 1763) and developed by Pierre-Simon Laplace, says how to revise a belief. In words: updated belief is proportional to your prior belief times how likely the evidence would be if the belief were true.",
    "A classic example: a disease affects 1 in 1,000 people, and a test is 99 percent accurate. If you test positive, the chance you have it is far lower than 99 percent, around 9 percent, because healthy people vastly outnumber sick ones and a small error rate on many people gives many false alarms. Ignoring the starting rate, the 'prior', is a common mistake.",
    "In AI this becomes a general way to handle uncertainty. Spam filters use naive Bayes, which combines word clues as if independent. Bayesian networks, developed by Judea Pearl in the 1980s, map cause and effect among many uncertain variables. Bayesian methods also underlie many ways of estimating how unsure a model is.",
    "The approach fuses prior knowledge with data, which helps when data is scarce. It can be computationally heavy, and results depend on the chosen prior, which critics call subjective."
  ],
  steps: ["State a prior belief.", "Observe evidence.", "Compute how likely the evidence is under each possibility.", "Combine into an updated (posterior) belief and repeat."],
  whyItMatters: "It is the principled math of learning from evidence and underlies spam filters, medical diagnosis tools and robotics.",
  limits: "Needs priors and can be expensive to compute exactly; wrong assumptions give confident wrong answers.",
  misconceptions: ["Myth: A 99 percent accurate test means a 99 percent chance you have the disease. Reality: base rates matter hugely."],
  related: ["probabilistic-models", "hidden-markov-models", "machine-learning"],
  people: ["thomas-bayes", "pierre-simon-laplace", "judea-pearl"],
  sources: [{ t: "Bayes' theorem", u: "https://en.wikipedia.org/wiki/Bayes%27_theorem", k: "wiki" }, { t: "Bayesian network", u: "https://en.wikipedia.org/wiki/Bayesian_network", k: "wiki" }, { t: "scikit-learn: Naive Bayes", u: "https://scikit-learn.org/stable/modules/naive_bayes.html", k: "article" }],
  learnMore: [{ t: "3Blue1Brown: Bayes theorem", u: "https://www.3blue1brown.com/topics/probability", k: "video" }, { t: "Judea Pearl, The Book of Why", u: "https://en.wikipedia.org/wiki/The_Book_of_Why", k: "book" }]
},
{
  id: "probabilistic-models", checked: "2026-12", name: "Probabilistic Models", group: "Learning", level: 2, era: "winter2", year: 1988,
  eli5: "Instead of a single confident answer, a probabilistic model gives chances for each possibility, such as 'probably 80 percent rain'.",
  analogy: "A weather forecaster who says '70 percent chance of rain' is telling you both a guess and how sure she is. Probabilistic models talk like that.",
  explain: [
    "The world is noisy and our information incomplete, so many AI methods describe things with probability distributions rather than fixed answers. A model might say a photo is 92 percent a dog, 5 percent a wolf. Uncertainty becomes part of the output.",
    "Generative probabilistic models learn how the data itself is produced, so they can both score and create examples. Discriminative models learn only the boundary between classes. Examples span Gaussian mixture models, naive Bayes, Bayesian networks and hidden Markov models, up to modern language models, which assign probabilities to the next word.",
    "Graphical models, popularized in AI by Judea Pearl's 1988 book on probabilistic reasoning, draw variables as nodes and dependencies as arrows. This makes huge joint distributions manageable by using only the dependencies that exist.",
    "Training often means maximum likelihood: choose parameters that make the observed data most probable. Whether probabilities reflect reality is called calibration, and neural networks are often overconfident, so checking it matters."
  ],
  steps: ["Choose a family of distributions to describe the data.", "Fit its parameters, often by maximizing the likelihood of training data.", "Use it to compute probabilities of outcomes.", "Check that predicted probabilities match real frequencies."],
  whyItMatters: "Reasoning under uncertainty is central to medicine, robotics, language and any decision with incomplete information.",
  limits: "Exact computation is often intractable, assumptions of independence can be wrong, and models can be overconfident.",
  misconceptions: ["Myth: A model that outputs 99 percent is 99 percent likely correct. Reality: that is true only if the model is well calibrated."],
  related: ["bayesian-reasoning", "hidden-markov-models", "language-model", "machine-learning"],
  people: ["judea-pearl", "daphne-koller", "michael-jordan"],
  sources: [{ t: "Graphical model", u: "https://en.wikipedia.org/wiki/Graphical_model", k: "wiki" }, { t: "Probabilistic Reasoning in Intelligent Systems (Pearl, 1988)", u: "https://shop.elsevier.com/books/probabilistic-reasoning-in-intelligent-systems/pearl/978-1-55860-479-7", k: "book" }, { t: "Maximum likelihood estimation", u: "https://en.wikipedia.org/wiki/Maximum_likelihood_estimation", k: "wiki" }],
  learnMore: [{ t: "Pattern Recognition and Machine Learning (Bishop)", u: "https://www.microsoft.com/en-us/research/publication/pattern-recognition-machine-learning/", k: "book" }, { t: "Stanford CS228: Probabilistic graphical models", u: "https://ermongroup.github.io/cs228-notes/", k: "course" }]
},
{
  id: "hidden-markov-models", checked: "2026-12", name: "Hidden Markov Models", group: "Learning", level: 3, era: "winter2", year: 1989,
  eli5: "A model for sequences where something hidden changes over time and we only see clues, like guessing the weather from whether someone carries an umbrella.",
  analogy: "You are in a windowless room and can only watch whether visitors bring umbrellas. From the pattern over days you infer which days were rainy, even though you never saw the sky.",
  explain: [
    "A Markov chain, named for Andrey Markov, is a system that hops between states where the next state depends only on the current one. In a hidden Markov model (HMM), those states are not directly visible. Each state instead emits an observation with some probability.",
    "An HMM has three ingredients: transition probabilities (how likely to move between hidden states), emission probabilities (how likely each observation is in each state), and starting probabilities. With these, classic algorithms answer questions: the forward algorithm scores how likely a sequence is, the Viterbi algorithm finds the single most likely hidden path, and Baum-Welch learns the probabilities from data.",
    "HMMs powered speech recognition for decades: hidden states were parts of sounds or words and observations were audio features. Lawrence Rabiner's 1989 tutorial helped spread them. They were also used in part-of-speech tagging and in biology for modeling DNA and protein sequences.",
    "Neural networks, including recurrent networks and later transformers, largely replaced HMMs in speech and language because they capture longer memory and richer patterns."
  ],
  steps: ["Define hidden states and the probabilities of moving between them.", "Define how each state produces observations.", "Given observations, use Viterbi to find the likeliest hidden sequence.", "Use Baum-Welch to learn probabilities from unlabeled sequences."],
  whyItMatters: "HMMs made practical speech recognition and sequence analysis possible before deep learning.",
  limits: "Memory is only one step deep and the hidden state set is small and fixed.",
  misconceptions: ["Myth: HMMs are obsolete everywhere. Reality: they still appear in bioinformatics and as simple baselines."],
  related: ["probabilistic-models", "bayesian-reasoning", "recurrent-networks", "speech-recognition-synthesis"],
  people: ["andrey-markov", "leonard-baum", "lawrence-rabiner", "andrew-viterbi"],
  sources: [{ t: "A tutorial on hidden Markov models (Rabiner, 1989)", u: "https://doi.org/10.1109/5.18626", k: "paper" }, { t: "Hidden Markov model", u: "https://en.wikipedia.org/wiki/Hidden_Markov_model", k: "wiki" }, { t: "Viterbi algorithm", u: "https://en.wikipedia.org/wiki/Viterbi_algorithm", k: "wiki" }],
  learnMore: [{ t: "Jurafsky & Martin: Speech and Language Processing", u: "https://web.stanford.edu/~jurafsky/slp3/", k: "book" }, { t: "Markov chain", u: "https://en.wikipedia.org/wiki/Markov_chain", k: "wiki" }]
},
{
  id: "k-means-clustering", checked: "2026-12", name: "k-Means Clustering", group: "Learning", level: 1, era: "winter2", year: 1957, viz: "kmeans",
  eli5: "Pick k centers, assign every dot to its nearest center, move each center to the middle of its dots, and repeat until nothing changes.",
  analogy: "Placing k pizza shops in a city. Each house goes to its nearest shop; then each shop relocates to the middle of its customers. Repeat, and neighborhoods settle.",
  explain: [
    "k-means is the best-known clustering method for unlabeled data. You choose how many groups, k, in advance. The algorithm, often credited to Stuart Lloyd (developed 1957, published 1982) and independently others, alternates two easy steps.",
    "First, assign every point to the closest center (centroid). Second, move each centroid to the average position of the points assigned to it. Each round never increases the total squared distance from points to their centers, so the process converges, though perhaps to a local optimum.",
    "Because the start matters, you usually run it several times with different starting centers, or use k-means++ for smarter starts, and keep the best result. Choosing k is a judgment call; methods like the elbow plot or silhouette score help.",
    "Typical uses are customer segmentation, compressing image colors, and grouping documents. Its assumptions are strong: it likes round, similar-sized clusters and is thrown off by outliers or oddly shaped groups."
  ],
  steps: ["Choose k and place k centers at random.", "Assign each point to its nearest center.", "Move each center to the mean of its points.", "Repeat steps 2-3 until assignments stop changing."],
  whyItMatters: "It is a simple, fast first tool for finding structure in data and teaches the idea of iterative improvement.",
  limits: "You must pick k, results depend on initialization, and it fails on non-round clusters.",
  misconceptions: ["Myth: The clusters it finds are real categories. Reality: it will always return k groups, even in data with none."],
  related: ["unsupervised-learning", "dimensionality-reduction", "feature-engineering"],
  people: ["stuart-lloyd", "james-macqueen", "hugo-steinhaus"],
  sources: [{ t: "k-means clustering", u: "https://en.wikipedia.org/wiki/K-means_clustering", k: "wiki" }, { t: "scikit-learn: Clustering", u: "https://scikit-learn.org/stable/modules/clustering.html", k: "article" }],
  learnMore: [{ t: "Visualizing K-Means (Naftali Harris)", u: "https://www.naftaliharris.com/blog/visualizing-k-means-clustering/", k: "article" }, { t: "Google: Clustering course", u: "https://developers.google.com/machine-learning/clustering", k: "course" }]
},
{
  id: "dimensionality-reduction", checked: "2026-12", name: "Dimensionality Reduction", group: "Learning", level: 2, era: "winter2", year: 1901,
  eli5: "Squash data with many measurements into a few numbers that keep the most important differences, so it is easier to see and work with.",
  analogy: "A shadow of a 3D object on a wall loses a dimension but, if you pick the right angle, still shows the shape well. Dimensionality reduction hunts for the best angle.",
  explain: [
    "Data often has hundreds or thousands of features: every pixel of an image, every gene in a sample. Yet real variation usually lives in a much smaller space, since features are correlated. Reducing dimensions removes redundancy and makes patterns plottable.",
    "Principal component analysis (PCA), invented by Karl Pearson in 1901 and developed by Harold Hotelling, finds new axes along which the data varies most. Keep the first few and you retain most of the information. It is linear and fast.",
    "Nonlinear methods like t-SNE (van der Maaten and Hinton, 2008) and UMAP (2018) produce 2D maps in which similar items land close together, and are popular for visualizing embeddings. Autoencoders do the same with neural networks.",
    "A motivation is the 'curse of dimensionality': in very high dimensions, points grow far apart and data becomes sparse, hurting many algorithms. Be careful reading maps, though: distances and cluster sizes in t-SNE plots can mislead."
  ],
  steps: ["Center and scale the data.", "Find the directions of greatest variation (PCA).", "Keep the top few directions.", "Project each data point onto them to get a compact representation."],
  whyItMatters: "It helps visualize, compress and denoise data and can speed up and improve downstream models.",
  limits: "Information is lost; linear methods miss curved structure; nonlinear maps can create misleading pictures.",
  misconceptions: ["Myth: Clusters and gaps in a t-SNE plot are exact. Reality: they depend on settings and distort distances."],
  related: ["unsupervised-learning", "autoencoders", "word-embeddings", "feature-engineering"],
  people: ["karl-pearson", "harold-hotelling", "laurens-van-der-maaten", "geoffrey-hinton"],
  sources: [{ t: "Principal component analysis", u: "https://en.wikipedia.org/wiki/Principal_component_analysis", k: "wiki" }, { t: "scikit-learn: Decomposition (PCA)", u: "https://scikit-learn.org/stable/modules/decomposition.html", k: "article" }, { t: "t-distributed stochastic neighbor embedding", u: "https://en.wikipedia.org/wiki/T-distributed_stochastic_neighbor_embedding", k: "wiki" }, { t: "UMAP: Uniform Manifold Approximation and Projection (McInnes et al., 2018)", u: "https://arxiv.org/abs/1802.03426", k: "paper" }],
  learnMore: [{ t: "Distill: How to Use t-SNE Effectively", u: "https://distill.pub/2016/misread-tsne/", k: "article" }, { t: "Curse of dimensionality", u: "https://en.wikipedia.org/wiki/Curse_of_dimensionality", k: "wiki" }]
},
{
  id: "feature-engineering", checked: "2026-12", name: "Feature Engineering", group: "Learning", level: 1, era: "winter2", year: 1990,
  eli5: "Choosing and shaping the clues you give a model, such as turning a date into 'day of week', so learning gets easier.",
  analogy: "Before a doctor can diagnose, someone must decide what to measure: temperature, blood pressure, age. Choosing good measurements often matters more than the doctor's cleverness.",
  explain: [
    "A feature is one measurable property used as input to a model. The raw data is often awkward: a timestamp, a free-text address, a photo. Feature engineering turns it into informative numbers: hour of day, distance from city center, counts of edges in an image.",
    "Common tricks include scaling numbers to similar ranges, converting categories to one-hot vectors, combining features (price per square meter), handling missing values and extracting statistics over time windows. Good features encode human understanding of the problem, which is why practitioners often say it was the most important step in classic machine learning.",
    "For vision and speech, researchers once hand-designed features such as SIFT or HOG descriptors. A key promise of deep learning is representation learning: the network discovers useful features itself from raw pixels or text, which sharply reduced hand-crafting in those areas.",
    "For tables of business data, careful features plus gradient-boosted trees remain hard to beat. A hazard is leakage: accidentally including information that would not be available at prediction time, which makes results look great in testing and fail in use."
  ],
  steps: ["Understand the problem and raw data.", "Create or transform features that capture useful signals.", "Scale and encode them for the model.", "Check for leakage and keep only features that help on validation data."],
  whyItMatters: "Better inputs often improve results more than fancier algorithms, and the mindset still guides data work.",
  limits: "It is labor-intensive, domain-specific, and can embed human assumptions or bias.",
  misconceptions: ["Myth: Deep learning made features irrelevant. Reality: it automates them for images, audio and text, but data preparation still matters."],
  related: ["machine-learning", "dimensionality-reduction", "decision-trees", "deep-learning"],
  people: ["andrew-ng", "david-lowe"],
  sources: [{ t: "Feature engineering", u: "https://en.wikipedia.org/wiki/Feature_engineering", k: "wiki" }, { t: "scikit-learn: Preprocessing data", u: "https://scikit-learn.org/stable/modules/preprocessing.html", k: "article" }],
  learnMore: [{ t: "Google ML Crash Course: Working with numerical and categorical data", u: "https://developers.google.com/machine-learning/crash-course", k: "course" }, { t: "Representation Learning: A Review (Bengio et al.)", u: "https://arxiv.org/abs/1206.5538", k: "paper" }]
},
{
  id: "ensemble-methods", checked: "2026-12", name: "Ensemble Methods", group: "Learning", level: 2, era: "winter2", year: 1996,
  eli5: "Combine many models and let them vote. The crowd is usually wiser than any single member.",
  analogy: "Guessing the number of jellybeans in a jar. Individual guesses are wildly off, but the average of hundreds is often remarkably close.",
  explain: [
    "An ensemble trains several models and combines their predictions by voting or averaging. It works when the models make different mistakes, so the errors partly cancel.",
    "Bagging (bootstrap aggregating, Leo Breiman, 1996) trains each model on a random resample of the data. Random forests (Breiman, 2001) bag decision trees and also randomize which features each split may use, giving a robust, low-fuss method that cuts variance.",
    "Boosting builds models in sequence, each focusing on the examples the previous ones got wrong. AdaBoost (Freund and Schapire, 1990s) was an early success, and gradient boosting (Friedman) with libraries like XGBoost and LightGBM became a staple winner in data-science competitions on tabular data.",
    "Stacking trains a final model to blend the others. The Netflix Prize (2006-2009) was famously won by blended ensembles of many models. The cost is complexity and speed, and ensembles are harder to explain than single models."
  ],
  steps: ["Train several diverse models (different data samples, features or algorithms).", "Get each model's prediction.", "Combine by averaging or voting (or a learned blender).", "Check the combined result on held-out data."],
  whyItMatters: "Ensembles deliver some of the most accurate everyday machine learning, especially on spreadsheet-like data.",
  limits: "More compute and memory, harder to interpret, and gains vanish if models are too similar.",
  misconceptions: ["Myth: Any ensemble beats its best member. Reality: it helps most when members are accurate yet different."],
  related: ["decision-trees", "bias-variance", "overfitting", "supervised-learning"],
  people: ["leo-breiman", "yoav-freund", "robert-schapire", "jerome-friedman"],
  sources: [{ t: "Random forests (Breiman, 2001)", u: "https://doi.org/10.1023/A:1010933404324", k: "paper" }, { t: "Ensemble learning", u: "https://en.wikipedia.org/wiki/Ensemble_learning", k: "wiki" }, { t: "scikit-learn: Ensembles", u: "https://scikit-learn.org/stable/modules/ensemble.html", k: "article" }],
  learnMore: [{ t: "Gradient boosting", u: "https://en.wikipedia.org/wiki/Gradient_boosting", k: "wiki" }, { t: "An Introduction to Statistical Learning", u: "https://www.statlearning.com/", k: "book" }]
}
);
