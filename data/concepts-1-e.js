(globalThis.AI = globalThis.AI || {}); AI.concepts = AI.concepts || [];
AI.concepts.push(
{
  id: "autoencoders", checked: "2026-12", name: "Autoencoders", group: "Neural Nets", level: 2, era: "deep", year: 2006,
  eli5: "A network that squeezes its input into a tiny summary and then tries to rebuild the original from that summary; to do well, it must learn what really matters.",
  analogy: "Describing a painting over the phone to a friend who then redraws it. If you can only speak for ten seconds, you must pick the most important details, and the friend's redraw shows how well you chose.",
  explain: [
    "An autoencoder has two halves. The encoder compresses the input (an image, say) into a small vector called the code or latent representation. The decoder tries to reconstruct the original from that code. Training minimizes the difference between the input and the reconstruction, with no labels needed, so it is a form of unsupervised (or self-supervised) learning.",
    "The narrow code is a bottleneck, which forces the network to keep only the essential features. In 2006 Geoffrey Hinton and Ruslan Salakhutdinov showed deep autoencoders could reduce dimensionality better than PCA, and similar ideas helped revive deep learning.",
    "Variants add useful twists. Denoising autoencoders learn to repair corrupted inputs. Sparse autoencoders encourage only a few active code units, a technique now used to study the features inside large language models. Variational autoencoders (VAEs, Kingma and Welling, 2013) make the code a probability distribution so you can sample new, realistic examples.",
    "Autoencoder ideas sit inside modern image generators too: latent diffusion models compress images with an autoencoder, then generate in that compact space."
  ],
  steps: ["Feed an input into the encoder.", "Compress it to a small code.", "Decode the code back into a reconstruction.", "Adjust weights to make the reconstruction closer to the input."],
  whyItMatters: "They learn compact representations without labels, and underlie compression, denoising, anomaly detection and generative models.",
  limits: "Reconstructions can be blurry, and without constraints the model may just copy the input rather than learn something meaningful.",
  misconceptions: ["Myth: Autoencoders just compress files like zip. Reality: they learn a lossy, task-relevant representation, not exact storage."],
  related: ["unsupervised-learning", "dimensionality-reduction", "gans", "diffusion-models"],
  people: ["geoffrey-hinton", "ruslan-salakhutdinov", "diederik-kingma", "max-welling"],
  sources: [{ t: "Reducing the dimensionality of data with neural networks (Hinton & Salakhutdinov, 2006)", u: "https://doi.org/10.1126/science.1127647", k: "paper" }, { t: "Auto-Encoding Variational Bayes", u: "https://arxiv.org/abs/1312.6114", k: "paper" }, { t: "Autoencoder", u: "https://en.wikipedia.org/wiki/Autoencoder", k: "wiki" }],
  learnMore: [{ t: "Deep Learning Book, Ch.14 Autoencoders", u: "https://www.deeplearningbook.org/", k: "book" }, { t: "Variational autoencoder", u: "https://en.wikipedia.org/wiki/Variational_autoencoder", k: "wiki" }]
},
{
  id: "gans", checked: "2026-12", name: "Generative Adversarial Networks", group: "Vision & Media", level: 2, era: "deep", year: 2014,
  eli5: "Two networks play a game: one forges fake pictures, the other tries to spot the fakes. Each gets better by beating the other.",
  analogy: "A counterfeiter and a detective locked in an arms race. The detective learns the tell-tale flaws; the counterfeiter fixes them; eventually the fakes are very convincing.",
  explain: [
    "Ian Goodfellow and colleagues introduced GANs in 2014. A generator takes random noise and turns it into a candidate image. A discriminator looks at images, some real and some produced by the generator, and guesses which are which.",
    "They train together. The discriminator is rewarded for catching fakes; the generator is rewarded for fooling it. In the ideal outcome the generator's output becomes indistinguishable from real data, and the discriminator is reduced to guessing. The setup is called a minimax game.",
    "GANs rapidly produced impressive results: DCGAN, CycleGAN (style translation between image types) and NVIDIA's StyleGAN, which made photorealistic faces that went viral on sites showing people who do not exist. They also enabled deepfakes, raising concerns about misinformation.",
    "Training is notoriously unstable: the two players can oscillate, or the generator can collapse onto a few outputs (mode collapse). Around 2021-2022, diffusion models, which train more stably and cover diverse outputs better, overtook GANs for most image generation, though GANs remain fast at inference."
  ],
  steps: ["Generator makes fake samples from random noise.", "Discriminator sees real and fake samples and guesses which is which.", "Update the discriminator to catch fakes better.", "Update the generator to fool the improved discriminator; repeat."],
  whyItMatters: "GANs showed machines could create convincing images and spurred the generative AI wave and the deepfake debate.",
  limits: "Unstable training, mode collapse, and no direct measure of how well the whole data distribution is covered.",
  misconceptions: ["Myth: GANs power all AI image tools. Reality: most current text-to-image systems use diffusion models."],
  related: ["autoencoders", "diffusion-models", "text-to-image", "deep-learning"],
  people: ["ian-goodfellow", "yoshua-bengio", "tero-karras", "alec-radford"],
  sources: [{ t: "Generative Adversarial Networks (Goodfellow et al., 2014)", u: "https://arxiv.org/abs/1406.2661", k: "paper" }, { t: "Generative adversarial network", u: "https://en.wikipedia.org/wiki/Generative_adversarial_network", k: "wiki" }],
  learnMore: [{ t: "GAN Lab (interactive)", u: "https://poloclub.github.io/ganlab/", k: "article" }, { t: "Deep Learning Book, Ch.20", u: "https://www.deeplearningbook.org/", k: "book" }, { t: "Google ML Crash Course: GANs", u: "https://developers.google.com/machine-learning/gan", k: "course" }]
},
{
  id: "evaluation-benchmarks", checked: "2026-12", name: "Evaluation & Benchmarks", group: "Foundations", level: 2, era: "deep", year: 2010,
  eli5: "Benchmarks are standard tests for AI, like exams, so we can compare models fairly and see progress over time.",
  analogy: "A track meet. Everyone runs the same distance on the same track, so times can be compared. But a runner who only trains for that one track might not be a good all-round athlete.",
  explain: [
    "To know if a model works we measure it on data it did not train on. For classification we use accuracy, or more informative numbers like precision (of the things flagged, how many are right) and recall (of the real cases, how many did we catch). Accuracy alone misleads when one class is rare: a model that always says 'no fraud' is 99.9 percent accurate and useless.",
    "Shared benchmarks let the field compare methods. MNIST for digits, ImageNet for image classification, GLUE and SuperGLUE for language understanding, and MMLU for broad academic knowledge are well-known examples. Rising scores on such tests made progress visible, and the ImageNet challenge in particular catalyzed deep learning.",
    "Benchmarks saturate and break. Once models score near the ceiling, the test stops discriminating, and new harder ones appear. Test data may leak into training sets (contamination), some benchmarks contain labeling errors, and teams may tune specifically for the test, a case of Goodhart's law: when a measure becomes a target, it stops being a good measure.",
    "So evaluation increasingly mixes automatic tests, human judgments, red-teaming, and real-world task trials. A single number rarely captures usefulness, safety or fairness."
  ],
  steps: ["Hold out data the model never saw in training.", "Choose metrics that match the real goal (accuracy, precision, recall, human ratings).", "Score the model and compare with baselines and humans.", "Check for leakage and re-test on fresh data."],
  whyItMatters: "It is how we tell real progress from hype and decide whether a system is safe to use.",
  limits: "Benchmarks get saturated and gamed, may not reflect real use, and rarely measure harms or robustness.",
  misconceptions: ["Myth: A top benchmark score means a better product. Reality: it may just mean the test was well-targeted."],
  related: ["overfitting", "big-data-datasets", "supervised-learning", "ai-evaluation-agents"],
  people: ["fei-fei-li", "dan-hendrycks", "samuel-bowman"],
  sources: [{ t: "GLUE: A Multi-Task Benchmark (Wang et al.)", u: "https://arxiv.org/abs/1804.07461", k: "paper" }, { t: "Measuring Massive Multitask Language Understanding (Hendrycks et al.)", u: "https://arxiv.org/abs/2009.03300", k: "paper" }, { t: "Stanford AI Index", u: "https://aiindex.stanford.edu/", k: "data" }],
  learnMore: [{ t: "Precision and recall", u: "https://en.wikipedia.org/wiki/Precision_and_recall", k: "wiki" }, { t: "Goodhart's law", u: "https://en.wikipedia.org/wiki/Goodhart%27s_law", k: "wiki" }, { t: "scikit-learn: Model evaluation", u: "https://scikit-learn.org/stable/modules/model_evaluation.html", k: "article" }]
},
{
  id: "optimizers-adam", checked: "2026-12", name: "Optimizers & Adam", group: "Training & Efficiency", level: 3, era: "deep", year: 2014,
  eli5: "An optimizer is the rule for how to step downhill while training. Adam is a popular clever one that adjusts its step size for each weight.",
  analogy: "Hiking in fog: plain gradient descent takes equal steps by feel. Momentum is like a heavy ball that keeps rolling in a steady direction. Adam also remembers how bumpy each path has been and takes careful steps where the ground is jittery.",
  explain: [
    "Plain stochastic gradient descent (SGD) uses the current gradient scaled by a single learning rate. It struggles in narrow ravines, where the gradient bounces side to side and moves slowly along the valley floor.",
    "Momentum adds a running average of past gradients, like velocity, smoothing out the zigzag and speeding progress in consistent directions. RMSProp and AdaGrad adapt the step size per weight, giving smaller steps to weights with large, noisy gradients and larger steps to those with small gradients.",
    "Adam (Kingma and Ba, 2014) combines both: it keeps a moving average of gradients (momentum) and of squared gradients (scale), corrects their early-training bias, and steps by roughly momentum divided by the square root of the scale. It works well with little tuning, which made it the default for many projects, including transformers. A variant, AdamW, decouples weight decay and is common for large language models.",
    "No optimizer is best everywhere. SGD with momentum often generalizes slightly better in vision, while Adam-style methods are the norm in language. Learning-rate schedules, such as warmup then decay, matter as much as the optimizer."
  ],
  steps: ["Compute the gradient for a mini-batch.", "Update running averages of the gradient and its square.", "Scale each weight's step by those averages.", "Apply the update, then repeat."],
  whyItMatters: "The optimizer decides how fast and how reliably a model trains, and Adam made training easier to get working.",
  limits: "Adam stores extra memory per weight, may generalize worse than tuned SGD in some tasks, and still needs a sensible learning rate.",
  misconceptions: ["Myth: Adaptive optimizers remove the need to tune the learning rate. Reality: they reduce, but do not remove, the need."],
  related: ["gradient-descent", "backpropagation", "batch-normalization", "regularization"],
  people: ["diederik-kingma", "jimmy-ba", "geoffrey-hinton"],
  sources: [{ t: "Adam: A Method for Stochastic Optimization (Kingma & Ba)", u: "https://arxiv.org/abs/1412.6980", k: "paper" }, { t: "Stochastic gradient descent", u: "https://en.wikipedia.org/wiki/Stochastic_gradient_descent", k: "wiki" }],
  learnMore: [{ t: "Ruder: An overview of gradient descent optimization algorithms", u: "https://www.ruder.io/optimizing-gradient-descent/", k: "article" }, { t: "Distill: Why Momentum Really Works", u: "https://distill.pub/2017/momentum/", k: "article" }]
},
{
  id: "batch-normalization", checked: "2026-12", name: "Batch Normalization", group: "Training & Efficiency", level: 3, era: "deep", year: 2015,
  eli5: "A trick that keeps the numbers flowing through a network tidy and well-scaled, so training is faster and steadier.",
  analogy: "Imagine each class in a school grading on a wildly different scale. Before comparing, you rescale every class's scores to the same average and spread. Batch normalization does that rescaling inside the network, layer after layer.",
  explain: [
    "As a network trains, the numbers each layer receives keep shifting because earlier layers keep changing. Sergey Ioffe and Christian Szegedy proposed batch normalization in 2015: for each mini-batch, normalize a layer's values to zero mean and unit spread, then let the network learn a new scale and shift for them.",
    "The effect was dramatic: networks trained with much higher learning rates, needed less careful starting weights, and reached the same accuracy in far fewer steps. It also acted as a mild regularizer, because each example is normalized using batch statistics that change a little each time.",
    "The original explanation, reducing 'internal covariate shift', has been debated; later work argued the real benefit is a smoother loss landscape that makes gradients more predictable. At test time the model uses running averages gathered during training.",
    "Batch norm is a staple in convolutional nets such as ResNet. It works poorly with tiny batches or sequences, so transformers use layer normalization, which normalizes across features within each example, and recent LLMs often use the simpler RMSNorm."
  ],
  steps: ["Take the layer's outputs for a mini-batch.", "Subtract the batch mean and divide by the batch spread.", "Apply a learned scale and shift.", "At test time use stored running averages instead of batch statistics."],
  whyItMatters: "It made very deep networks trainable quickly and reliably, speeding up the deep learning boom.",
  limits: "Depends on batch size, behaves differently in training and testing, and is awkward for sequences.",
  misconceptions: ["Myth: It is understood why it works. Reality: the original explanation is contested, even though the effect is clear."],
  related: ["optimizers-adam", "dropout", "cnn", "transformer"],
  people: ["sergey-ioffe", "christian-szegedy", "jimmy-ba"],
  sources: [{ t: "Batch Normalization (Ioffe & Szegedy, 2015)", u: "https://arxiv.org/abs/1502.03167", k: "paper" }, { t: "Batch normalization", u: "https://en.wikipedia.org/wiki/Batch_normalization", k: "wiki" }],
  learnMore: [{ t: "How Does Batch Normalization Help Optimization? (Santurkar et al.)", u: "https://arxiv.org/abs/1805.11604", k: "paper" }, { t: "Layer Normalization (Ba et al.)", u: "https://arxiv.org/abs/1607.06450", k: "paper" }]
},
{
  id: "dropout", checked: "2026-12", name: "Dropout", group: "Training & Efficiency", level: 2, era: "deep", year: 2012,
  eli5: "During training, randomly switch off some neurons so the network cannot rely on any single one, which makes it sturdier.",
  analogy: "A sports team that randomly benches players in practice. Everyone has to learn to cover for others, so the team is not helpless when one star is missing.",
  explain: [
    "In dropout, each training step randomly 'drops' a fraction of neurons (often 20 to 50 percent), setting their outputs to zero. The network must make good predictions with whichever neurons remain, so it cannot let one neuron depend on very specific partners. Hinton and colleagues called this preventing 'co-adaptation'.",
    "At test time all neurons are active, with outputs scaled to compensate. One way to see it: training a huge number of different thinned networks that share weights, then averaging them at test time, an ensemble in one model.",
    "Introduced by Geoffrey Hinton's group (preprint 2012, with the full Srivastava et al. paper in 2014), dropout cut overfitting sharply on vision and speech tasks and was used in AlexNet's fully connected layers.",
    "Today it is used more sparingly. Batch norm, data augmentation and huge datasets reduce the need, and very large language models trained on huge data for about one pass often use little or no dropout. It still helps on smaller datasets."
  ],
  steps: ["For each training step, randomly zero out a fraction of neurons.", "Compute the forward pass with the thinned network.", "Backpropagate and update the active weights.", "At test time use all neurons, scaled appropriately."],
  whyItMatters: "It is a simple, widely used guard against overfitting.",
  limits: "Slows convergence, adds a setting to tune, and gives little benefit when data is abundant.",
  misconceptions: ["Myth: Dropout deletes neurons permanently. Reality: different random neurons are dropped each step and all return at test time."],
  related: ["overfitting", "regularization", "ensemble-methods", "batch-normalization"],
  people: ["geoffrey-hinton", "nitish-srivastava", "alex-krizhevsky", "ilya-sutskever"],
  sources: [{ t: "Dropout: A Simple Way to Prevent Neural Networks from Overfitting (JMLR, 2014)", u: "https://jmlr.org/papers/v15/srivastava14a.html", k: "paper" }, { t: "Improving neural networks by preventing co-adaptation of feature detectors", u: "https://arxiv.org/abs/1207.0580", k: "paper" }],
  learnMore: [{ t: "Dilution (neural networks)", u: "https://en.wikipedia.org/wiki/Dilution_(neural_networks)", k: "wiki" }, { t: "Deep Learning Book, Ch.7", u: "https://www.deeplearningbook.org/", k: "book" }]
},
{
  id: "transfer-learning", checked: "2026-12", name: "Transfer Learning", group: "Training & Efficiency", level: 1, era: "deep", year: 2014,
  eli5: "Reuse what a model already learned on one big task as a head start for a new, smaller task.",
  analogy: "Someone who plays piano learns the guitar faster than a total beginner. Reading music, rhythm and finger skills carry over.",
  explain: [
    "Training a network from scratch needs lots of data and compute. Transfer learning starts from a model pretrained on a big, general task and adapts it to your own. A vision network trained on ImageNet has already learned edges, textures and shapes that are useful for X-rays or plant diseases too.",
    "The standard recipes: use the pretrained network as a fixed feature extractor and train only a new final layer, or fine-tune some or all layers with a small learning rate on your data. Studies such as Yosinski and colleagues (2014) showed early layers are general and later layers more task-specific, which explains why this works.",
    "In language, transfer learning went mainstream around 2018 with ULMFiT, ELMo, BERT and GPT: pretrain on huge amounts of raw text, then fine-tune for tasks like sentiment or question answering. Today's foundation models take this to the extreme, with one pretrained model adapted to countless uses, sometimes through just prompting.",
    "Transfer works best when source and target are related. If they differ too much, transferring can mislead (negative transfer), and biases or flaws in the base model travel along."
  ],
  steps: ["Start from a model pretrained on a large, general dataset.", "Replace or add the final layer for your task.", "Optionally freeze early layers and train the rest on your small dataset.", "Evaluate and adjust how much to fine-tune."],
  whyItMatters: "It lets small teams build strong models with little data, and underlies the foundation-model approach.",
  limits: "Needs related source and target tasks; inherits the base model's biases; can forget useful knowledge if fine-tuned carelessly.",
  misconceptions: ["Myth: You always need millions of examples. Reality: with a good pretrained model, hundreds can suffice."],
  related: ["fine-tuning", "pretraining", "deep-learning", "cnn"],
  people: ["jason-yosinski", "jeremy-howard", "andrew-ng", "sebastian-ruder"],
  sources: [{ t: "How transferable are features in deep neural networks? (Yosinski et al.)", u: "https://arxiv.org/abs/1411.1792", k: "paper" }, { t: "Transfer learning", u: "https://en.wikipedia.org/wiki/Transfer_learning", k: "wiki", unverified: true }, { t: "A Survey on Transfer Learning (Pan & Yang, 2010)", u: "https://doi.org/10.1109/TKDE.2009.191", k: "paper" }],
  learnMore: [{ t: "Stanford CS231n: Transfer Learning", u: "https://cs231n.github.io/transfer-learning/", k: "course" }, { t: "fast.ai Practical Deep Learning", u: "https://course.fast.ai/", k: "course" }]
},
{
  id: "activation-functions", checked: "2026-12", name: "Activation Functions", group: "Neural Nets", level: 2, era: "deep", year: 2011,
  eli5: "The little bend a neuron adds to its output, which lets a network learn curvy, complicated patterns instead of only straight lines.",
  analogy: "A dimmer switch versus a plain wire. A wire passes signal proportionally; an activation function can say 'ignore weak signals, and let strong ones through', which adds real decision-making.",
  explain: [
    "After a neuron adds up its weighted inputs, it passes the total through an activation function. Without it, stacking layers would still be one big linear calculation, no more powerful than a single layer. The non-linear bend is what lets depth add capability.",
    "Early networks used smooth S-shaped functions: sigmoid (squashes to 0-1) and tanh (squashes to -1 to 1). These saturate: for large inputs the slope is nearly flat, so gradients vanish and deep networks learn slowly.",
    "The rectified linear unit, ReLU, outputs zero for negative inputs and the input itself for positive ones. It is dirt-cheap and keeps gradients alive for positive values, so it helped make deep networks trainable; Glorot, Bordes and Bengio (2011) and AlexNet (2012) popularized it. Its weakness is 'dead' neurons stuck at zero, addressed by variants such as Leaky ReLU.",
    "Transformers commonly use smoother relatives such as GELU or gated versions like SwiGLU. Softmax, a related function on the output layer, turns a list of scores into probabilities that sum to one, used for picking classes or next words."
  ],
  steps: ["The neuron computes its weighted sum.", "Apply the activation function (e.g. ReLU: keep positives, zero out negatives).", "Pass the result to the next layer.", "Backpropagation uses the function's slope to update weights."],
  whyItMatters: "Non-linearity is what gives neural networks their power, and a good choice makes deep training practical.",
  limits: "Poor choices cause vanishing gradients or dead neurons; best choices are found mostly by experiment.",
  misconceptions: ["Myth: Activation functions are optional details. Reality: remove them and a deep network collapses into a simple linear model."],
  related: ["artificial-neuron", "neural-network", "universal-approximation", "backpropagation"],
  people: ["yoshua-bengio", "xavier-glorot", "geoffrey-hinton", "kunihiko-fukushima"],
  sources: [{ t: "Activation function", u: "https://en.wikipedia.org/wiki/Activation_function", k: "wiki", unverified: true }, { t: "Deep Sparse Rectifier Neural Networks (Glorot, Bordes, Bengio, AISTATS 2011)", u: "https://proceedings.mlr.press/v15/glorot11a.html", k: "paper" }, { t: "Rectifier (neural networks)", u: "https://en.wikipedia.org/wiki/Rectified_linear_unit", k: "wiki", unverified: true }, { t: "Deep Learning (Goodfellow et al.), Ch.6", u: "https://www.deeplearningbook.org/", k: "book", unverified: true }],
  learnMore: [{ t: "Nielsen: Why are deep networks hard to train?", u: "http://neuralnetworksanddeeplearning.com/chap5.html", k: "book" }, { t: "TensorFlow Playground", u: "https://playground.tensorflow.org/", k: "article" }]
},
{
  id: "universal-approximation", checked: "2026-12", name: "Universal Approximation", group: "Neural Nets", level: 3, era: "winter2", year: 1989,
  eli5: "A neural network with enough neurons can imitate almost any smooth pattern or function, to whatever accuracy you want.",
  analogy: "Building any shape out of enough tiny LEGO bricks. With enough bricks, you can approximate any smooth curve closely, though the theorem does not tell you how to find the right arrangement.",
  explain: [
    "In 1989 George Cybenko proved that a network with one hidden layer of sigmoid neurons can approximate any continuous function on a bounded region as closely as desired, provided it has enough hidden neurons. Kurt Hornik, Maxwell Stinchcombe and Halbert White showed a similar result in the same year, and later work extended it to other activation functions such as ReLU.",
    "Intuitively, each hidden neuron makes a small bump or step. Add enough bumps with the right heights and positions, and you can trace any curve, like drawing a smooth hill with many small blocks.",
    "The theorem is an existence result, and it is easy to over-read. It does not say how many neurons you need (possibly astronomically many), whether training will find the right weights, or that the network will generalize from finite examples. Depth matters in practice: some functions need exponentially fewer neurons in deep networks than in shallow ones.",
    "Even so, it answers a basic worry: neural networks are not fundamentally limited in what they could represent, unlike the single perceptron, which cannot do XOR."
  ],
  steps: ["Pick a target function you wish to imitate.", "Use many hidden neurons, each contributing a small bump or step.", "Set weights so the bumps add up to the target.", "More neurons give a closer match."],
  whyItMatters: "It shows neural networks have enough expressive power to represent a very wide range of tasks.",
  limits: "It says nothing about learnability, data needs, efficiency, or generalization.",
  misconceptions: ["Myth: It proves any neural network can learn anything. Reality: it proves a good network exists, not that training will find it."],
  related: ["neural-network", "activation-functions", "perceptron", "deep-learning"],
  people: ["george-cybenko", "kurt-hornik"],
  sources: [{ t: "Approximation by superpositions of a sigmoidal function (Cybenko, 1989)", u: "https://doi.org/10.1007/BF02551274", k: "paper" }, { t: "Multilayer feedforward networks are universal approximators (Hornik et al., 1989)", u: "https://doi.org/10.1016/0893-6080(89)90020-8", k: "paper", unverified: true }, { t: "Universal approximation theorem", u: "https://en.wikipedia.org/wiki/Universal_approximation_theorem", k: "wiki", unverified: true }],
  learnMore: [{ t: "Nielsen: A visual proof that neural nets can compute any function", u: "http://neuralnetworksanddeeplearning.com/chap4.html", k: "book" }, { t: "Deep Learning Book, Ch.6.4", u: "https://www.deeplearningbook.org/", k: "book" }]
}
);
