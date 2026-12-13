(globalThis.AI = globalThis.AI || {}); AI.concepts = AI.concepts || [];
AI.concepts.push(
{
  id: "artificial-neuron", checked: "2026-12", name: "Artificial Neuron", group: "Neural Nets", level: 1, era: "birth", year: 1943, viz: "neuron",
  eli5: "A tiny calculator that takes several numbers in, decides how much each one matters, adds them up, and outputs a number saying how strongly to 'fire'.",
  analogy: "Picture a committee member deciding whether to go to a party. Friends' opinions come in, some trusted more than others. If the weighted total of enthusiasm passes a personal bar, the member says yes.",
  explain: [
    "Warren McCulloch and Walter Pitts proposed a simplified model of a brain cell in 1943: it receives signals, and if the combined input is strong enough, it fires. It was a logical idea rather than a realistic biology model, but it showed that networks of such units could compute.",
    "A modern artificial neuron does three things. First, multiply each input by a weight (how important that input is). Second, add up the results plus a bias (a built-in nudge that sets how easily the neuron fires). Third, pass that sum through an activation function that squashes or reshapes it into the output.",
    "In plain words: output = activation(weight1 x input1 + weight2 x input2 + ... + bias). The weights are the learnable part. Training a network is the process of finding good weights.",
    "One neuron on its own can only draw a straight dividing line between two groups. Its power comes from wiring thousands or billions of them in layers, which is the neural network."
  ],
  steps: ["Multiply every input by its weight.", "Add all the products and the bias.", "Pass the total through an activation function.", "Send the result onward as the neuron's output."],
  whyItMatters: "It is the basic building block of every neural network, from digit readers to large language models.",
  limits: "It is loosely inspired by, not a faithful copy of, real neurons, which are far more complex. A single neuron can only separate things with a straight line.",
  misconceptions: ["Myth: Artificial neurons work like brain cells. Reality: they are a drastic simplification, just a weighted sum plus a simple function."],
  related: ["perceptron", "activation-functions", "neural-network"],
  people: ["warren-mcculloch", "walter-pitts", "frank-rosenblatt"],
  sources: [{ t: "A logical calculus of the ideas immanent in nervous activity (1943)", u: "https://doi.org/10.1007/BF02478259", k: "paper" }, { t: "Artificial neuron", u: "https://en.wikipedia.org/wiki/Artificial_neuron", k: "wiki" }],
  learnMore: [{ t: "Neural Networks and Deep Learning, Ch.1 (Nielsen)", u: "http://neuralnetworksanddeeplearning.com/chap1.html", k: "book" }, { t: "3Blue1Brown: But what is a neural network?", u: "https://www.3blue1brown.com/topics/neural-networks", k: "video" }]
},
{
  id: "perceptron", checked: "2026-12", name: "The Perceptron", group: "Neural Nets", level: 1, era: "golden", year: 1958, viz: "perceptron",
  eli5: "The perceptron is the first learning machine of its kind: it learns to sort things into two groups by nudging its weights whenever it gets one wrong.",
  analogy: "Imagine tuning a set of dials to rate whether a fruit is ripe. Each time your verdict is wrong, you turn the dials slightly toward the right answer. After many fruits, the dials settle.",
  explain: [
    "Frank Rosenblatt at the Cornell Aeronautical Laboratory introduced the perceptron in 1957-58, first as a program and then as a custom machine, the Mark I Perceptron, which looked at a small grid of light sensors. The press of the time made bold claims about what such machines might become.",
    "The perceptron is a single artificial neuron with a step output: add up weighted inputs, and output 1 if the total passes zero, else 0. The learning rule is simple. If the answer is correct, change nothing. If it is wrong, move each weight a little in the direction that would have helped.",
    "Rosenblatt's convergence theorem shows that if the two groups can be separated by a straight line (or flat plane), this rule will find such a divider in a finite number of steps.",
    "In 1969 Marvin Minsky and Seymour Papert's book 'Perceptrons' proved that a single-layer perceptron cannot learn some simple patterns, like XOR (output 1 only if exactly one input is on). The book is often credited with dampening interest in neural networks for years, though the story is more nuanced; they knew multi-layer versions could do more, but no good way to train them was widely known until backpropagation."
  ],
  steps: ["Start with small random weights.", "Show an example and compute the output.", "If wrong, add or subtract the input from the weights depending on the error.", "Cycle through the data until nothing is misclassified."],
  whyItMatters: "It was the first trainable neural model and the ancestor of today's deep networks.",
  limits: "It only handles problems where a straight line separates the classes (linear separability); XOR is the classic failure.",
  misconceptions: ["Myth: Minsky and Papert proved neural nets were useless. Reality: they showed limits of single-layer perceptrons; multi-layer networks were not ruled out."],
  related: ["artificial-neuron", "neural-network", "backpropagation"],
  people: ["frank-rosenblatt", "marvin-minsky", "seymour-papert"],
  sources: [{ t: "The perceptron: a probabilistic model (Rosenblatt, 1958)", u: "https://doi.org/10.1037/h0042519", k: "paper" }, { t: "Perceptron", u: "https://en.wikipedia.org/wiki/Perceptron", k: "wiki" }, { t: "Perceptrons (book)", u: "https://en.wikipedia.org/wiki/Perceptrons_(book)", k: "wiki" }],
  learnMore: [{ t: "Neural Networks and Deep Learning, Ch.1 (Nielsen)", u: "http://neuralnetworksanddeeplearning.com/chap1.html", k: "book" }, { t: "scikit-learn: Perceptron", u: "https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.Perceptron.html", k: "article" }]
},
{
  id: "neural-network", checked: "2026-12", name: "Neural Network", group: "Neural Nets", level: 1, era: "expert", year: 1986, viz: "nn-playground",
  eli5: "A neural network is lots of tiny calculators arranged in layers; each layer passes its results to the next, and together they can learn very complicated patterns.",
  analogy: "Think of an assembly line in a factory. The first station spots simple things like edges, the next combines edges into shapes, the next shapes into faces. Each station is simple, but the line as a whole can do something remarkable.",
  explain: [
    "A neural network stacks layers of artificial neurons. The input layer holds the raw numbers (pixels, words turned into numbers). Hidden layers in between transform them. The output layer gives the answer, such as probabilities for each possible digit.",
    "Between layers, every connection has a weight. Early on the weights are random and the network's answers are nonsense. Training shows it examples, measures its error with a loss function, and adjusts all the weights a little using backpropagation and gradient descent. Repeat millions of times and useful structure emerges.",
    "The key is non-linearity. If every neuron only did weighted sums, stacking layers would still collapse into one simple linear rule. Activation functions between layers let the network bend and curve its decision boundaries, which is how it can solve things like XOR that one perceptron cannot.",
    "Early layers tend to learn simple features and later layers learn more abstract ones, as seen in vision networks. Today's networks can have billions of weights. Their inner workings are hard to interpret, so researchers study them like a new kind of natural object."
  ],
  steps: ["Feed input numbers to the first layer.", "Each layer computes weighted sums and activations, passing results forward.", "Compare the output to the correct answer using a loss.", "Adjust weights backward through the layers, then repeat."],
  whyItMatters: "Neural networks power modern vision, speech, translation and language models.",
  limits: "They need lots of data and compute, can be hard to explain, and may fail unpredictably on unusual inputs.",
  misconceptions: ["Myth: More layers always means smarter. Reality: depth helps only with enough data, good design and stable training."],
  related: ["artificial-neuron", "backpropagation", "activation-functions", "deep-learning", "universal-approximation"],
  people: ["geoffrey-hinton", "david-rumelhart", "yann-lecun", "yoshua-bengio"],
  sources: [{ t: "Learning representations by back-propagating errors (Nature, 1986)", u: "https://www.doi.org/10.1038/323533A0", k: "paper" }, { t: "Neural Networks and Deep Learning (Nielsen)", u: "http://neuralnetworksanddeeplearning.com/", k: "book", unverified: true }, { t: "Neural network (machine learning)", u: "https://en.wikipedia.org/wiki/Neural_network_(machine_learning)", k: "wiki", unverified: true }, { t: "Deep Learning (Goodfellow, Bengio, Courville)", u: "https://www.deeplearningbook.org/", k: "book", unverified: true }],
  learnMore: [{ t: "3Blue1Brown: Neural networks series", u: "https://www.3blue1brown.com/topics/neural-networks", k: "video" }, { t: "TensorFlow Playground", u: "https://playground.tensorflow.org/", k: "article" }, { t: "Karpathy: Neural Networks, Zero to Hero", u: "https://karpathy.ai/zero-to-hero.html", k: "course" }]
},
{
  id: "backpropagation", checked: "2026-12", name: "Backpropagation", group: "Neural Nets", level: 2, era: "expert", year: 1986, viz: "backprop",
  eli5: "After a network makes a mistake, backpropagation works backward through it to figure out how much each weight contributed, so every weight can be nudged the right way.",
  analogy: "A relay team loses a race. The coach replays the race backward from the finish line, checking how each runner's handoff added to the final delay, and gives each one a tailored tip.",
  explain: [
    "A network has millions of weights. To improve it we need to know, for each weight, 'if I increase this a tiny bit, does the error go up or down, and by how much?' That slope is called a gradient. Computing it naively for every weight would be hopelessly slow.",
    "Backpropagation does it efficiently using the chain rule from calculus. The forward pass computes outputs layer by layer. The backward pass starts at the loss and, moving layer by layer toward the input, reuses earlier results to get every weight's gradient in roughly the cost of one extra pass.",
    "The idea has a tangled history. Seppo Linnainmaa described reverse-mode automatic differentiation in 1970, Paul Werbos proposed using it for neural nets in the 1970s, and David Rumelhart, Geoffrey Hinton and Ronald Williams popularized it in their 1986 Nature paper by showing networks learning useful internal representations. Credit is shared among several people.",
    "Today, frameworks such as PyTorch do backpropagation automatically (autograd), so engineers rarely write it by hand, but it is the engine behind virtually all neural network training."
  ],
  steps: ["Run the forward pass and compute the loss.", "Compute how the loss changes with respect to the output layer's values.", "Use the chain rule to push that blame back one layer at a time.", "Use the gradients to update each weight (via gradient descent)."],
  whyItMatters: "It made training multi-layer networks practical, ending the single-layer limits that stalled early neural nets.",
  limits: "Gradients can vanish or explode in deep networks, it needs differentiable operations, and it is not a model of how brains learn.",
  misconceptions: ["Myth: Backpropagation is a learning algorithm by itself. Reality: it only computes gradients; an optimizer such as gradient descent uses them to update weights."],
  related: ["gradient-descent", "neural-network", "loss-function", "optimizers-adam"],
  people: ["david-rumelhart", "geoffrey-hinton", "ronald-williams", "paul-werbos", "seppo-linnainmaa"],
  sources: [{ t: "Learning representations by back-propagating errors (Nature, 1986)", u: "https://doi.org/10.1038/323533a0", k: "paper" }, { t: "Backpropagation", u: "https://en.wikipedia.org/wiki/Backpropagation", k: "wiki" }, { t: "Who invented backpropagation? (Connectionists list, 2014)", u: "https://mailman.srv.cs.cmu.edu/pipermail/connectionists/2014-July/027186.html", k: "article" }],
  learnMore: [{ t: "3Blue1Brown: Backpropagation intuition", u: "https://www.3blue1brown.com/topics/neural-networks", k: "video" }, { t: "Nielsen: How the backpropagation algorithm works", u: "http://neuralnetworksanddeeplearning.com/chap2.html", k: "book" }, { t: "Karpathy: micrograd and Zero to Hero", u: "https://karpathy.ai/zero-to-hero.html", k: "course" }]
},
{
  id: "gradient-descent", checked: "2026-12", name: "Gradient Descent", group: "Training & Efficiency", level: 1, era: "expert", year: 1847, viz: "gradient-descent",
  eli5: "A way to improve step by step: check which direction is downhill on the 'error landscape' and take a small step that way, again and again.",
  analogy: "You are on a foggy hillside and want the valley. You cannot see far, but you can feel which way the ground slopes under your feet. Step downhill, feel again, repeat.",
  explain: [
    "Imagine every possible setting of the model's weights as a point on a landscape, where the height is the loss (how wrong the model is). Training means finding a low point. The gradient at your current spot points uphill; going the opposite way lowers the error fastest.",
    "The update rule in words: new weight = old weight minus (learning rate x gradient). The learning rate is the step size. Too small and training crawls; too large and you overshoot, bouncing around or even diverging.",
    "The method is old: Augustin-Louis Cauchy described it in 1847 for solving equations. In machine learning we rarely use all the data per step. Stochastic gradient descent (SGD) uses a random small batch, giving a noisy but much cheaper estimate, and the noise can even help escape poor spots.",
    "Real loss landscapes have ravines, plateaus and saddle points rather than one tidy bowl. Variants such as momentum and Adam smooth the path. Surprisingly, in huge networks simple gradient-based training often finds very good solutions."
  ],
  steps: ["Start at some random weights.", "Compute the gradient of the loss (using backpropagation).", "Step in the opposite direction, scaled by the learning rate.", "Repeat until the loss stops improving."],
  whyItMatters: "It is the core optimization method that trains nearly every modern neural network.",
  limits: "It can get stuck on plateaus or poor local solutions, is sensitive to the learning rate, and needs a differentiable loss.",
  misconceptions: ["Myth: It always finds the single best answer. Reality: it finds a good-enough low spot, not guaranteed to be the lowest."],
  related: ["backpropagation", "loss-function", "optimizers-adam", "neural-network"],
  people: ["augustin-cauchy", "herbert-robbins", "geoffrey-hinton"],
  sources: [{ t: "Gradient descent", u: "https://en.wikipedia.org/wiki/Gradient_descent", k: "wiki" }, { t: "Lemaréchal: Cauchy and the gradient method", u: "https://ems.press/content/book-chapter-files/27368?nt=1", k: "article" }, { t: "An overview of gradient descent optimization algorithms (Ruder)", u: "https://www.ruder.io/optimizing-gradient-descent/", k: "article" }],
  learnMore: [{ t: "3Blue1Brown: Gradient descent, how neural networks learn", u: "https://www.3blue1brown.com/topics/neural-networks", k: "video" }, { t: "Distill: Why Momentum Really Works", u: "https://distill.pub/2017/momentum/", k: "article" }, { t: "Google ML Crash Course: Gradient descent", u: "https://developers.google.com/machine-learning/crash-course", k: "course" }]
},
{
  id: "loss-function", checked: "2026-12", name: "Loss Function", group: "Training & Efficiency", level: 1, era: "winter2", year: 1805,
  eli5: "A score that tells the model how wrong it is. Training tries to push this score down.",
  analogy: "Playing darts blindfolded, a friend calls out how many centimeters you missed the bullseye after each throw. That number is the loss, and your aim improves by shrinking it.",
  explain: [
    "A loss function takes the model's prediction and the true answer and turns the gap into a single number. Low is good. Without it, the model would have no direction to improve in; with it, training becomes an optimization problem.",
    "For predicting numbers, a common choice is mean squared error: square each miss and average them (squaring makes big misses count more). The idea goes back to least squares, published by Legendre in 1805 and used by Gauss. For categories, cross-entropy is typical: it heavily penalizes being confidently wrong and rewards giving high probability to the correct class.",
    "The choice of loss quietly defines what the model values. A loss that treats all errors equally will not care that missing a cancer case is worse than a false alarm, unless you weight it that way. Losses may also include extra terms, such as a penalty on large weights (regularization).",
    "A loss must be smooth enough for gradient descent to follow. Often the loss we train on is only a stand-in for what we actually care about (accuracy, user satisfaction), so a gap between them can appear."
  ],
  steps: ["The model makes a prediction.", "Compare it with the true answer.", "Convert the difference into a single number (the loss).", "Use its gradient to update the model; repeat."],
  whyItMatters: "It defines the goal of training, so choosing it well shapes what the model learns.",
  limits: "A lower loss does not always mean a better real-world result, and badly chosen losses can optimize the wrong thing.",
  misconceptions: ["Myth: Loss and accuracy are the same. Reality: loss is a smooth training signal; accuracy counts right answers. They often move together, but not always."],
  related: ["gradient-descent", "backpropagation", "regularization", "supervised-learning"],
  people: ["carl-friedrich-gauss", "adrien-marie-legendre", "claude-shannon"],
  sources: [{ t: "Loss function", u: "https://en.wikipedia.org/wiki/Loss_function", k: "wiki" }, { t: "Cross-entropy", u: "https://en.wikipedia.org/wiki/Cross-entropy", k: "wiki" }, { t: "Least squares", u: "https://en.wikipedia.org/wiki/Least_squares", k: "wiki" }, { t: "Adrien-Marie Legendre (MacTutor)", u: "https://mathshistory.st-andrews.ac.uk/BEA/legendre_bea.pdf", k: "article" }],
  learnMore: [{ t: "Google ML Crash Course: Linear regression and loss", u: "https://developers.google.com/machine-learning/crash-course", k: "course" }, { t: "Deep Learning Book, Ch.5", u: "https://www.deeplearningbook.org/", k: "book" }]
},
{
  id: "overfitting", checked: "2026-12", name: "Overfitting & Generalization", group: "Learning", level: 1, era: "winter2", year: 1990, viz: "overfitting",
  eli5: "Overfitting is when a model memorizes its practice questions, quirks and all, and then does badly on the real test.",
  analogy: "A student who memorizes the answers to last year's exam word for word but never learns the subject. Give them new questions and they are lost.",
  explain: [
    "The goal of learning is generalization: performing well on data never seen before. A model with lots of flexibility can fit its training set perfectly, including random noise and flukes, which makes it worse on new data. That is overfitting. The opposite, underfitting, is a model too simple to capture even the real pattern.",
    "We detect overfitting by splitting data. Train on one part, check on a held-out validation set, and finally on a test set touched as little as possible. If training error keeps falling while validation error rises, the model has begun memorizing.",
    "Remedies include collecting more data, simplifying the model, stopping training early, adding regularization or dropout, augmenting the data (flipped, cropped images), and using cross-validation to choose settings reliably.",
    "Modern surprise: very large neural networks can fit training data perfectly and still generalize well, and some show a 'double descent' curve where error falls, rises, then falls again as models grow. The classical rules of thumb are not the whole story."
  ],
  steps: ["Split data into training, validation and test sets.", "Train while watching both training and validation error.", "If validation error turns upward, stop or simplify or regularize.", "Report the final score on the untouched test set."],
  whyItMatters: "It is the most common way machine learning projects fail quietly, looking great in the lab and poor in the world.",
  limits: "Held-out data can leak or differ from real use, so even good test scores may mislead.",
  misconceptions: ["Myth: Perfect training accuracy means a great model. Reality: it may simply mean memorization."],
  related: ["regularization", "bias-variance", "dropout", "supervised-learning"],
  people: ["vladimir-vapnik", "leo-breiman", "mikhail-belkin"],
  sources: [{ t: "Overfitting", u: "https://en.wikipedia.org/wiki/Overfitting", k: "wiki" }, { t: "Reconciling modern machine learning practice and the bias-variance trade-off (Belkin et al.)", u: "https://arxiv.org/abs/1812.11118", k: "paper" }, { t: "scikit-learn: Cross-validation", u: "https://scikit-learn.org/stable/modules/cross_validation.html", k: "article" }],
  learnMore: [{ t: "Google ML Crash Course: Generalization", u: "https://developers.google.com/machine-learning/crash-course", k: "course" }, { t: "Double descent", u: "https://en.wikipedia.org/wiki/Double_descent", k: "wiki" }]
},
{
  id: "regularization", checked: "2026-12", name: "Regularization", group: "Training & Efficiency", level: 2, era: "winter2", year: 1970,
  eli5: "Regularization gently discourages a model from becoming too complicated, so it learns the broad pattern rather than memorizing details.",
  analogy: "A tailor asked to fit a suit may follow every wrinkle of the mannequin. Regularization is a rule that says 'keep the cut simple': a slightly looser fit that suits many people.",
  explain: [
    "A flexible model can wiggle through every training point. Regularization adds a price for complexity so that the model must justify any extra wiggle by a real improvement in fit.",
    "The classic forms add a penalty on the size of the weights. L2 regularization (ridge, or 'weight decay') adds the sum of squared weights to the loss, shrinking all weights smoothly. L1 regularization (lasso) adds the sum of absolute values, which tends to push some weights to exactly zero and so selects features. Arthur Hoerl and Robert Kennard introduced ridge regression in 1970, and Robert Tibshirani the lasso in 1996.",
    "In deep learning, regularization is a family of tricks: weight decay, dropout, early stopping, data augmentation and adding noise. All aim to improve generalization by limiting how finely the model can fit the training set.",
    "A strength setting controls the trade-off: too little and you overfit; too much and the model underfits. It is usually tuned with validation data."
  ],
  steps: ["Add a penalty term (such as the sum of squared weights) to the loss.", "Choose how strong the penalty is.", "Train as usual; large weights now cost extra.", "Tune the strength on validation data."],
  whyItMatters: "It is one of the main defenses against overfitting and is used in almost every model.",
  limits: "It needs tuning, can hide rather than fix poor data, and too much of it causes underfitting.",
  misconceptions: ["Myth: Regularization is only for linear models. Reality: weight decay, dropout and others are standard in deep nets."],
  related: ["overfitting", "bias-variance", "dropout", "loss-function"],
  people: ["robert-tibshirani", "arthur-hoerl", "andrey-tikhonov"],
  sources: [{ t: "Regularization (mathematics)", u: "https://en.wikipedia.org/wiki/Regularization_(mathematics)", k: "wiki" }, { t: "Lasso (statistics)", u: "https://en.wikipedia.org/wiki/Lasso_(statistics)", k: "wiki" }, { t: "scikit-learn: Linear models (ridge, lasso)", u: "https://scikit-learn.org/stable/modules/linear_model.html", k: "article" }],
  learnMore: [{ t: "Deep Learning Book, Ch.7 Regularization", u: "https://www.deeplearningbook.org/", k: "book" }, { t: "An Introduction to Statistical Learning", u: "https://www.statlearning.com/", k: "book" }]
},
{
  id: "bias-variance", checked: "2026-12", name: "Bias-Variance Tradeoff", group: "Learning", level: 2, era: "winter2", year: 1992,
  eli5: "Models can be wrong in two ways: too stubborn and simple (high bias), or too jumpy and sensitive to the training data (high variance). The art is balancing them.",
  analogy: "Archery. A shooter whose arrows cluster tightly but away from the bullseye has high bias. One whose arrows scatter everywhere around the bullseye has high variance. You want arrows both centered and tight.",
  explain: [
    "Imagine training the same kind of model on many different random samples of data. Bias is how far the average prediction sits from the truth: a too-simple model, such as a straight line for curved data, is systematically off. Variance is how much predictions change from sample to sample: a very flexible model chases noise and changes wildly.",
    "For squared error, expected error splits neatly into bias squared plus variance plus irreducible noise (randomness no model can predict). Making a model more complex typically lowers bias but raises variance, so total error is often U-shaped with a sweet spot in the middle.",
    "This view explains why simple models underfit, flexible ones overfit, and why tools such as regularization, more data, and ensembles help: bagging reduces variance by averaging, while boosting reduces bias.",
    "A modern caveat: huge neural networks do not always follow the U-shape. Studies of double descent show test error can drop again after the point where the model can fit the training data exactly, so the classic picture is a useful guide, not a law."
  ],
  steps: ["Measure error from a too-simple model (high bias).", "Measure error from a very flexible model (high variance).", "Increase complexity until validation error is lowest.", "Use regularization or ensembles to tune the balance."],
  whyItMatters: "It gives a clear way to diagnose why a model is failing and what to try next.",
  limits: "The clean decomposition applies to squared error; it is less tidy for other losses and for very large modern models.",
  misconceptions: ["Myth: You must always trade one for the other. Reality: more data and smarter methods can reduce both."],
  related: ["overfitting", "regularization", "ensemble-methods", "machine-learning"],
  people: ["stuart-geman", "mikhail-belkin"],
  sources: [{ t: "Bias-variance tradeoff", u: "https://en.wikipedia.org/wiki/Bias%E2%80%93variance_tradeoff", k: "wiki" }, { t: "Neural networks and the bias/variance dilemma (Geman et al., 1992)", u: "https://doi.org/10.1162/neco.1992.4.1.1", k: "paper" }],
  learnMore: [{ t: "An Introduction to Statistical Learning", u: "https://www.statlearning.com/", k: "book" }, { t: "scikit-learn: Underfitting vs. overfitting", u: "https://scikit-learn.org/stable/auto_examples/model_selection/plot_underfitting_overfitting.html", k: "article" }]
}
);
