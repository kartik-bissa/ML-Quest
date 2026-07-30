/** Content adapted from:
 * - https://github.com/amitshekhariitbhu/machine-learning-interview-questions
 * - https://www.datacamp.com/blog/top-machine-learning-interview-questions
 */

export const LEVELS = [
  {
    id: 1,
    title: 'ML Fundamentals',
    type: 'general',
    color: '#FF6B6B',
    emoji: '🌱',
    blurb: 'Core ideas every ML engineer must know',
    modes: ['quiz', 'flashcards', 'interview'],
    unlockStars: 0,
  },
  {
    id: 2,
    title: 'Regression Realm',
    type: 'regression',
    color: '#4ECDC4',
    emoji: '📈',
    blurb: 'Linear, logistic & regression metrics',
    modes: ['quiz', 'flashcards', 'interview', 'coding'],
    unlockStars: 1,
  },
  {
    id: 3,
    title: 'Algorithm Arcade',
    type: 'algorithms',
    color: '#FFE66D',
    emoji: '🌳',
    blurb: 'Trees, forests, SVM, KNN & boosting',
    modes: ['quiz', 'flashcards', 'interview'],
    unlockStars: 2,
  },
  {
    id: 4,
    title: 'Feature Factory',
    type: 'preprocessing',
    color: '#95E1D3',
    emoji: '🔧',
    blurb: 'Scaling, encoding, missing data & selection',
    modes: ['quiz', 'flashcards', 'interview'],
    unlockStars: 3,
  },
  {
    id: 5,
    title: 'Deep Dive',
    type: 'deep-learning',
    color: '#F38181',
    emoji: '🧠',
    blurb: 'Nets, activations, dropout & backprop',
    modes: ['quiz', 'flashcards', 'interview', 'coding'],
    unlockStars: 4,
  },
  {
    id: 6,
    title: 'Eval Empire',
    type: 'evaluation',
    color: '#AA96DA',
    emoji: '📊',
    blurb: 'Confusion matrix, ROC, precision & recall',
    modes: ['quiz', 'flashcards', 'interview'],
    unlockStars: 5,
  },
  {
    id: 7,
    title: 'NLP Nest',
    type: 'nlp',
    color: '#FCBAD3',
    emoji: '📝',
    blurb: 'Embeddings, transformers & text tricks',
    modes: ['quiz', 'flashcards', 'interview'],
    unlockStars: 6,
  },
  {
    id: 8,
    title: 'Vision Valley',
    type: 'computer-vision',
    color: '#A8D8EA',
    emoji: '👁️',
    blurb: 'CNNs, YOLO, transfer learning',
    modes: ['quiz', 'flashcards', 'interview'],
    unlockStars: 7,
  },
  {
    id: 9,
    title: 'Code Candy',
    type: 'coding',
    color: '#FF9A3C',
    emoji: '💻',
    blurb: 'Implement MSE, KNN, activations & more',
    modes: ['coding', 'quiz'],
    unlockStars: 8,
  },
  {
    id: 10,
    title: 'Interview Boss',
    type: 'advanced',
    color: '#FF5E78',
    emoji: '👑',
    blurb: 'LLM, RAG, drift & system-design heat',
    modes: ['quiz', 'interview', 'flashcards', 'coding'],
    unlockStars: 9,
  },
]

export const QUIZZES = {
  1: [
    {
      q: 'What is Machine Learning?',
      options: [
        'Hard-coding rules for every scenario',
        'Systems that learn patterns from data to make predictions or decisions',
        'Only neural networks with GPUs',
        'A database query language',
      ],
      answer: 1,
      explain: 'ML enables systems to improve from data without being explicitly programmed for every case.',
    },
    {
      q: 'Supervised vs Unsupervised learning — which is true?',
      options: [
        'Supervised uses unlabeled data; unsupervised uses labels',
        'Supervised uses labeled targets; unsupervised finds structure without labels',
        'They are the same',
        'Unsupervised always needs reinforcement rewards',
      ],
      answer: 1,
      explain: 'Supervised needs labeled targets (classification/regression). Unsupervised finds patterns (clustering, PCA).',
    },
    {
      q: 'What is overfitting?',
      options: [
        'Model is too simple and underperforms on train and test',
        'Model memorizes training data and fails to generalize',
        'Model never converges',
        'Using too little compute',
      ],
      answer: 1,
      explain: 'Overfitting: great train score, poor unseen data. Fix with regularization, more data, simpler models, CV.',
    },
    {
      q: 'Classification vs Regression?',
      options: [
        'Classification predicts continuous values; regression predicts categories',
        'Classification predicts categories; regression predicts continuous values',
        'Both only work with images',
        'Regression needs unlabeled data only',
      ],
      answer: 1,
      explain: 'Classification → discrete labels. Regression → continuous numeric targets.',
    },
    {
      q: 'What is the bias-variance tradeoff?',
      options: [
        'Choosing GPU vs CPU',
        'Balancing underfitting (high bias) and overfitting (high variance)',
        'Only about neural network depth',
        'A database indexing strategy',
      ],
      answer: 1,
      explain: 'Good models balance bias and variance to generalize well.',
    },
    {
      q: 'Semi-supervised learning uses…',
      options: [
        'Only labeled data',
        'Only unlabeled data',
        'A mix of labeled and unlabeled data',
        'Only rewards from an environment',
      ],
      answer: 2,
      explain: 'Semi-supervised blends small labeled sets with large unlabeled sets (DataCamp).',
    },
  ],
  2: [
    {
      q: 'Assumptions of linear regression include…',
      options: [
        'Non-linear X–y relationship only',
        'Linearity, independent residuals, homoscedasticity, roughly normal residuals',
        'Features must be categorical',
        'No need for any residual assumptions',
      ],
      answer: 1,
      explain: 'Classic assumptions: linear relation, independent residuals, constant variance, normality of residuals.',
    },
    {
      q: 'How does logistic regression differ from linear regression?',
      options: [
        'Logistic predicts continuous y with MSE only',
        'Logistic models class probability via a sigmoid; linear predicts continuous targets',
        'They are identical algorithms',
        'Linear regression is only for images',
      ],
      answer: 1,
      explain: 'Logistic uses a sigmoid (or softmax) for classification probabilities.',
    },
    {
      q: 'R-squared measures…',
      options: [
        'Classification accuracy',
        'Proportion of variance in y explained by the model',
        'Clustering purity',
        'GPU utilization',
      ],
      answer: 1,
      explain: 'R² shows explained variance; adjusted R² penalizes extra features.',
    },
    {
      q: 'Multicollinearity means…',
      options: [
        'Target is multiclass',
        'Predictors are highly correlated with each other',
        'Too few samples',
        'Missing labels',
      ],
      answer: 1,
      explain: 'Check with VIF/correlation; it destabilizes coefficient estimates.',
    },
    {
      q: 'MAE vs MSE — which is more outlier-sensitive?',
      options: [
        'MAE',
        'MSE (and RMSE) because errors are squared',
        'They are equally sensitive',
        'Neither uses errors',
      ],
      answer: 1,
      explain: 'Squaring amplifies large residuals, so MSE/RMSE react more to outliers.',
    },
    {
      q: 'L1 (Lasso) vs L2 (Ridge) regularization?',
      options: [
        'L1 can zero coefficients (sparsity); L2 shrinks them smoothly',
        'L2 zeros coefficients; L1 does nothing',
        'They only apply to trees',
        'Neither affects complexity',
      ],
      answer: 0,
      explain: 'Lasso → feature selection via zeros. Ridge → shrinks weights.',
    },
  ],
  3: [
    {
      q: 'How do Decision Trees make splits?',
      options: [
        'Random coin flips only',
        'By choosing features/thresholds that best reduce impurity (e.g. Gini/entropy) or error',
        'Only using neural attention',
        'By sorting rows alphabetically',
      ],
      answer: 1,
      explain: 'Trees greedily pick splits that improve purity or reduce regression error.',
    },
    {
      q: 'Bagging vs Boosting?',
      options: [
        'Bagging builds models sequentially; boosting in parallel',
        'Bagging trains models in parallel on bootstrap samples; boosting trains sequentially focusing on errors',
        'They are identical',
        'Boosting only works for clustering',
      ],
      answer: 1,
      explain: 'Random Forest = bagging. Gradient Boosting/XGBoost = boosting.',
    },
    {
      q: 'How does Random Forest reduce variance?',
      options: [
        'By using a single deep tree',
        'By averaging many decorrelated trees (bootstrap + feature randomness)',
        'By removing all features',
        'By only using linear models',
      ],
      answer: 1,
      explain: 'Ensemble averaging of diverse trees cuts variance vs one deep tree.',
    },
    {
      q: 'KNN is best described as…',
      options: [
        'A parametric linear model',
        'A non-parametric method that predicts from nearby neighbors',
        'An unsupervised clustering-only algo',
        'A type of GAN',
      ],
      answer: 1,
      explain: 'KNN uses distance (often Euclidean) to k neighbors for class or regression.',
    },
    {
      q: 'The kernel trick in SVM…',
      options: [
        'Deletes features',
        'Implicitly maps data to higher dimensions for a linear separator',
        'Only works with images',
        'Removes the need for a margin',
      ],
      answer: 1,
      explain: 'Kernels compute similarity in a richer space without explicit mapping.',
    },
    {
      q: 'PCA is used for…',
      options: [
        'Supervised classification labels only',
        'Dimensionality reduction by finding directions of max variance',
        'Hyperparameter search',
        'Deploying models to mobile',
      ],
      answer: 1,
      explain: 'PCA projects data onto principal components for compression/visualization.',
    },
  ],
  4: [
    {
      q: 'Why scale features when values vary greatly?',
      options: [
        'Never needed',
        'Distance-based & gradient methods behave poorly / converge slowly without scaling',
        'Only for decision trees',
        'Only when using SQL',
      ],
      answer: 1,
      explain: 'Euclidean distance and gradient descent benefit from similar feature scales.',
    },
    {
      q: 'One-hot encoding is used for…',
      options: [
        'Continuous targets only',
        'Nominal categorical features without false ordinality',
        'Image pixels only',
        'Reducing batch size',
      ],
      answer: 1,
      explain: 'One-hot creates binary columns per category; avoid for high-cardinality without care.',
    },
    {
      q: 'Handling missing data — common approaches?',
      options: [
        'Always drop the entire dataset',
        'Impute (mean/median/mode/model), indicator flags, or drop rows/cols thoughtfully',
        'Replace with infinity',
        'Ignore and hope',
      ],
      answer: 1,
      explain: 'Choice depends on missingness mechanism and model sensitivity.',
    },
    {
      q: 'Feature selection vs feature extraction?',
      options: [
        'Same thing',
        'Selection keeps a subset of originals; extraction creates new compressed features (e.g. PCA)',
        'Extraction always needs labels',
        'Selection only works with images',
      ],
      answer: 1,
      explain: 'Selection = choose. Extraction = transform into fewer dimensions.',
    },
    {
      q: 'Imbalanced classes — helpful tactics?',
      options: [
        'Always use accuracy alone',
        'Resampling, class weights, better metrics (F1, PR-AUC), careful thresholds',
        'Delete the minority class',
        'Use only MSE',
      ],
      answer: 1,
      explain: 'Accuracy can mislead; balance data/metrics/thresholds.',
    },
    {
      q: 'Train / validation / test split purpose?',
      options: [
        'All three are identical',
        'Train fits; validation tunes; test estimates final generalization',
        'Test is used for gradient updates',
        'Validation replaces production monitoring',
      ],
      answer: 1,
      explain: 'Keep test untouched until the end to avoid optimistic bias.',
    },
  ],
  5: [
    {
      q: 'Why use activation functions?',
      options: [
        'To slow training only',
        'To introduce non-linearity so networks can learn complex functions',
        'They are optional decorations',
        'Only for linear regression',
      ],
      answer: 1,
      explain: 'Without non-linearities, stacked layers collapse to a linear map.',
    },
    {
      q: 'Why prefer ReLU over sigmoid/tanh in hidden layers?',
      options: [
        'ReLU always saturates more',
        'Sigmoid/tanh saturate → vanishing gradients; ReLU is sparse & eases deep training',
        'Sigmoid is faster on GPUs always',
        'Tanh is required by law',
      ],
      answer: 1,
      explain: 'Saturated sigmoids kill gradients; ReLU mitigates that (watch dying ReLU).',
    },
    {
      q: 'What is dropout?',
      options: [
        'Deleting the model file',
        'Randomly zeroing units during training as regularization',
        'A type of pooling only',
        'An optimizer like Adam',
      ],
      answer: 1,
      explain: 'Dropout reduces co-adaptation; typically off at inference (scaled weights).',
    },
    {
      q: 'Backpropagation computes…',
      options: [
        'Only forward predictions',
        'Gradients of the loss w.r.t. parameters via chain rule',
        'Cluster centroids',
        'SQL joins',
      ],
      answer: 1,
      explain: 'Backprop efficiently applies the chain rule through the computation graph.',
    },
    {
      q: 'Batch normalization helps by…',
      options: [
        'Removing all layers',
        'Normalizing layer inputs to stabilize/speed training',
        'Only encoding text',
        'Replacing loss functions',
      ],
      answer: 1,
      explain: 'BN reduces internal covariate shift and can allow higher learning rates.',
    },
    {
      q: 'Epoch, batch, iteration — correct mapping?',
      options: [
        'Epoch = one gradient step',
        'Epoch = one full pass over data; batch = subset; iteration = one update on a batch',
        'Batch = entire dataset always',
        'Iteration = one epoch always',
      ],
      answer: 1,
      explain: 'Classic training vocabulary from ML fundamentals.',
    },
  ],
  6: [
    {
      q: 'A confusion matrix shows…',
      options: [
        'Only RMSE',
        'TP, TN, FP, FN counts for classification',
        'GPU memory map',
        'Word embeddings',
      ],
      answer: 1,
      explain: 'From it you derive accuracy, precision, recall, F1.',
    },
    {
      q: 'Precision vs Recall?',
      options: [
        'Precision = TP/(TP+FN); Recall = TP/(TP+FP)',
        'Precision = TP/(TP+FP); Recall = TP/(TP+FN)',
        'They are the same',
        'Recall ignores false negatives',
      ],
      answer: 1,
      explain: 'Precision cares about false positives; recall about false negatives.',
    },
    {
      q: 'ROC-AUC of 0.5 means…',
      options: [
        'Perfect model',
        'Random guessing performance',
        'Worse than random always',
        '100% precision',
      ],
      answer: 1,
      explain: 'AUC near 1 is strong; 0.5 ≈ coin flip.',
    },
    {
      q: 'When is accuracy a bad primary metric?',
      options: [
        'Always',
        'On highly imbalanced datasets',
        'Only for regression',
        'Never',
      ],
      answer: 1,
      explain: 'A 99% majority baseline can look “accurate” while missing minorities.',
    },
    {
      q: 'Time-series cross-validation should…',
      options: [
        'Randomly shuffle future into past freely',
        'Respect temporal order (train past → test future)',
        'Ignore time entirely',
        'Use only leave-one-out on shuffled rows',
      ],
      answer: 1,
      explain: 'Future leakage invalidates evaluation (DataCamp).',
    },
    {
      q: 'Low bias + high variance — helpful fix?',
      options: [
        'Make the model much more complex',
        'Bagging/ensembles, regularization, more data, or fewer features',
        'Delete validation set',
        'Always switch to k-means',
      ],
      answer: 1,
      explain: 'High variance → overfit; bagging & regularization help.',
    },
  ],
  7: [
    {
      q: 'TF-IDF vs word embeddings?',
      options: [
        'Identical',
        'TF-IDF is sparse count-based importance; embeddings are dense semantic vectors',
        'Embeddings ignore meaning',
        'TF-IDF is only for images',
      ],
      answer: 1,
      explain: 'Embeddings capture similarity; TF-IDF weights rare informative terms.',
    },
    {
      q: 'Stemming vs Lemmatization?',
      options: [
        'Stemming → crude root/stem; lemmatization → valid dictionary lemma',
        'Lemmatization is always faster and cruder',
        'They only apply to speech audio',
        'No difference',
      ],
      answer: 0,
      explain: '“Changing” → stem “chang” vs lemma “change”.',
    },
    {
      q: 'What makes Transformers different from RNNs?',
      options: [
        'Transformers cannot do NLP',
        'Self-attention models long-range deps in parallel without recurrence',
        'RNNs always beat Transformers',
        'Transformers need no data',
      ],
      answer: 1,
      explain: 'Attention + positional info replace sequential RNN bottlenecks.',
    },
    {
      q: 'What is Bag-of-Words?',
      options: [
        'A neural attention head',
        'Representing text by word counts/occurrence, ignoring order',
        'A clustering algorithm',
        'A CNN filter',
      ],
      answer: 1,
      explain: 'Simple sparse representation; order/context is lost.',
    },
    {
      q: 'Word2Vec learns…',
      options: [
        'Decision tree splits',
        'Dense vector embeddings from local word context',
        'Only character fonts',
        'SQL schemas',
      ],
      answer: 1,
      explain: 'Predicts context (CBOW/Skip-gram) to place similar words nearby.',
    },
    {
      q: 'Syntactic analysis focuses on…',
      options: [
        'Only pixel colors',
        'Grammatical structure and relations between words',
        'GPU kernels',
        'Only sentiment polarity',
      ],
      answer: 1,
      explain: 'Parsing / syntax analysis of sentence structure.',
    },
  ],
  8: [
    {
      q: 'Why do CV inputs get huge for fully connected nets?',
      options: [
        'Images have few pixels',
        'Flattened images → enormous weight matrices (e.g. 250×250×3 × units)',
        'CNNs increase parameter count always vs FC',
        'Color is free',
      ],
      answer: 1,
      explain: 'Convolutions share filters to cut parameters (DataCamp example).',
    },
    {
      q: 'Small dataset + CNN — best practical approach?',
      options: [
        'Train a huge net from scratch always',
        'Transfer learning / fine-tune a pretrained model',
        'Use only random guessing',
        'Avoid augmentation forever',
      ],
      answer: 1,
      explain: 'Fine-tune last layers of a model trained on large data.',
    },
    {
      q: 'YOLO is known for…',
      options: [
        'Only text generation',
        'Real-time object detection in a single forward pass',
        'Only clustering tabular data',
        'Database indexing',
      ],
      answer: 1,
      explain: 'Predicts boxes + class probs efficiently.',
    },
    {
      q: 'Object detection vs classification?',
      options: [
        'Same task',
        'Detection localizes objects (boxes) + labels; classification labels whole image',
        'Classification always draws boxes',
        'Detection ignores classes',
      ],
      answer: 1,
      explain: 'Detection = where + what; classification = what for the image.',
    },
    {
      q: 'Pooling in CNNs mainly…',
      options: [
        'Increases spatial size always',
        'Downsamples feature maps, adds local invariance, cuts compute',
        'Replaces activation functions',
        'Only encodes text',
      ],
      answer: 1,
      explain: 'Max/avg pooling reduce spatial dimensions.',
    },
    {
      q: 'Data augmentation examples?',
      options: [
        'Deleting all labels',
        'Flips, crops, color jitter, rotations to expand effective data',
        'Only changing learning rate',
        'Removing convolutions',
      ],
      answer: 1,
      explain: 'Augmentation improves generalization when data is limited.',
    },
  ],
  9: [
    {
      q: 'MSE for predictions ŷ and targets y is…',
      options: [
        'mean(|y - ŷ|)',
        'mean((y - ŷ)²)',
        'max(y - ŷ)',
        'sum(y)',
      ],
      answer: 1,
      explain: 'Mean Squared Error averages squared residuals.',
    },
    {
      q: 'Softmax converts logits into…',
      options: [
        'Unnormalized scores',
        'A probability distribution over classes',
        'Binary 0/1 only without temperature',
        'Cluster IDs',
      ],
      answer: 1,
      explain: 'Softmax normalizes exp(logits) to sum to 1.',
    },
    {
      q: 'Implementing k-fold CV means…',
      options: [
        'Training once on all data',
        'Rotating held-out folds so each fold is tested once',
        'Only shuffling labels',
        'Using k as learning rate',
      ],
      answer: 1,
      explain: 'k folds → k train/eval rounds; average metrics.',
    },
    {
      q: 'Sigmoid maps any real to…',
      options: [
        '(-∞, ∞)',
        '(0, 1)',
        'Only integers',
        '[-2, 2] exactly',
      ],
      answer: 1,
      explain: 'σ(z) = 1/(1+e^{-z}).',
    },
    {
      q: 'Precision = TP / (TP + FP). Recall = ?',
      options: [
        'TP / (TP + FN)',
        'TN / (TN + FP)',
        'FP / (FP + TN)',
        'TP + TN',
      ],
      answer: 0,
      explain: 'Recall (sensitivity) uses false negatives in the denominator.',
    },
    {
      q: 'A simple bigram function typically…',
      options: [
        'Pairs each word with the next via zip(words, words[1:])',
        'Sorts characters alphabetically',
        'Trains a GAN',
        'Computes eigenvalues',
      ],
      answer: 0,
      explain: 'Classic coding warm-up from interview prep lists.',
    },
  ],
  10: [
    {
      q: 'Model drift is…',
      options: [
        'A faster optimizer',
        'Performance drop as production data/relationships change vs training',
        'Only GPU overheating',
        'A type of embedding',
      ],
      answer: 1,
      explain: 'Monitor data drift & concept drift in production.',
    },
    {
      q: 'RAG vs Fine-tuning — when prefer RAG?',
      options: [
        'When you only need a pirate speaking style',
        'When facts change often / private docs must ground answers',
        'Never — fine-tune always wins',
        'Only for CNNs',
      ],
      answer: 1,
      explain: 'RAG retrieves fresh/private context; fine-tune shapes behavior/style.',
    },
    {
      q: 'LLM hallucinations are mitigated by…',
      options: [
        'Ignoring citations',
        'RAG, better prompts, self-consistency, guardrails',
        'Removing all context',
        'Always lowering temperature to 0 with no retrieval',
      ],
      answer: 1,
      explain: 'Layered approaches reduce plausible-but-wrong outputs.',
    },
    {
      q: 'On-policy vs Off-policy RL?',
      options: [
        'On-policy: behavior == target policy; Off-policy: they can differ (e.g. Q-learning)',
        'They are identical',
        'Off-policy cannot learn',
        'On-policy forbids rewards',
      ],
      answer: 0,
      explain: 'SARSA is on-policy; Q-learning is classic off-policy.',
    },
    {
      q: 'Why Deep Q-Learning?',
      options: [
        'Q-tables scale poorly to huge state-action spaces; NNs approximate Q',
        'Tables always beat neural nets',
        'It removes rewards',
        'Only for linear regression',
      ],
      answer: 0,
      explain: 'Chess/Go-scale spaces need function approximation.',
    },
    {
      q: 'Ensemble learning mainly…',
      options: [
        'Uses one weak guess only',
        'Combines multiple models (bagging/boosting/stacking) for better performance',
        'Deletes diversity',
        'Avoids validation',
      ],
      answer: 1,
      explain: 'Bagging ↓ variance; boosting ↓ bias (typical story).',
    },
  ],
}

export const FLASHCARDS = {
  1: [
    { front: 'What is an Epoch?', back: 'One complete pass through the entire training dataset.' },
    { front: 'Batch vs Batch Size', back: 'Batch = subset of data for one update. Batch size = number of samples in that batch.' },
    { front: 'What is Bias (model)?', back: 'Error from overly simplistic assumptions → underfitting.' },
    { front: 'Reinforcement Learning', back: 'Agent learns actions via rewards/penalties from an environment.' },
    { front: 'Regularization', back: 'Techniques (L1/L2/dropout…) that reduce overfitting by constraining complexity.' },
    { front: 'Cross-validation', back: 'Robust evaluation by rotating train/validation splits (e.g. k-fold).' },
  ],
  2: [
    { front: 'Linear Regression goal', back: 'Fit a line/hyperplane minimizing error (often MSE) between predictions and continuous y.' },
    { front: 'Logistic Regression', back: 'Models P(class|x) with sigmoid/softmax; used for classification.' },
    { front: 'Adjusted R²', back: 'R² adjusted for number of predictors — penalizes useless features.' },
    { front: 'Homoscedasticity', back: 'Constant residual variance across levels of X (regression assumption).' },
    { front: 'Gradient Descent', back: 'Iteratively update params opposite the loss gradient to minimize cost.' },
    { front: 'Learning rate', back: 'Step size of parameter updates — too high diverges; too low trains slowly.' },
  ],
  3: [
    { front: 'Gini Impurity', back: 'Measure of class mix in a node; trees seek splits that reduce it.' },
    { front: 'XGBoost idea', back: 'Gradient-boosted trees with regularization, smart splits, and speed tricks.' },
    { front: 'Naive Bayes', back: 'Probabilistic classifier assuming feature independence given the class.' },
    { front: 'K-Means', back: 'Partitions data into K clusters by minimizing within-cluster variance.' },
    { front: 'SVM margin', back: 'Maximize distance between decision boundary and nearest support vectors.' },
    { front: 'Ensemble power', back: 'Many diverse weak learners → stronger, more stable predictor.' },
  ],
  4: [
    { front: 'Feature Engineering', back: 'Creating/transforming inputs that help the model learn better signals.' },
    { front: 'Standardization', back: 'Scale features to mean 0, std 1 (z-score).' },
    { front: 'Outliers', back: 'Extreme values — handle via capping, transforms, robust models, or removal.' },
    { front: 'Target encoding', back: 'Replace categories with statistics of the target (leakage-aware!).' },
    { front: 'Feature importance', back: 'Scores (tree impurity, permutation, SHAP…) for how useful a feature is.' },
    { front: 'Curse of dimensionality', back: 'As dims grow, data sparsifies; distances and sample needs explode.' },
  ],
  5: [
    { front: 'Perceptron', back: 'Simplest neural unit: weighted sum + activation → binary decision.' },
    { front: 'MLP', back: 'Multilayer Perceptron — stacked dense layers with nonlinear activations.' },
    { front: 'Softmax', back: 'Turns logits into a probability distribution over classes.' },
    { front: 'Vanishing gradients', back: 'Gradients shrink through deep/saturated layers → early layers learn slowly.' },
    { front: 'Adam optimizer', back: 'Adaptive moments optimizer combining momentum + RMSprop-style scaling.' },
    { front: 'Transfer learning', back: 'Reuse pretrained weights and fine-tune on a new related task.' },
  ],
  6: [
    { front: 'F1 Score', back: 'Harmonic mean of precision and recall — balances both.' },
    { front: 'Log loss', back: 'Penalizes confident wrong probabilistic predictions.' },
    { front: 'PR curve', back: 'Precision vs Recall across thresholds — great for imbalance.' },
    { front: 'MAE', back: 'Mean Absolute Error — average |y − ŷ|; robust to outliers vs MSE.' },
    { front: 'A/B testing (ML)', back: 'Compare model variants on live metrics with statistical rigor.' },
    { front: 'Threshold tuning', back: 'Adjust decision cutoff using PR/ROC for business costs.' },
  ],
  7: [
    { front: 'Attention (Q,K,V)', back: 'Query matches Keys to weight Values — focus on relevant tokens.' },
    { front: 'BERT', back: 'Bidirectional Transformer encoder pretrained for language understanding.' },
    { front: 'Positional embedding', back: 'Injects order information since attention is permutation-tolerant.' },
    { front: 'Perplexity', back: 'How surprised a language model is by the text — lower is better.' },
    { front: 'Seq2Seq', back: 'Encoder–decoder maps an input sequence to an output sequence.' },
    { front: 't-SNE', back: 'Nonlinear dim-reduction for visualizing high-dim embeddings.' },
  ],
  8: [
    { front: 'Convolution filter', back: 'Small kernel sliding over image to detect local patterns.' },
    { front: 'Stride', back: 'Step size of the kernel — larger stride → smaller maps.' },
    { front: 'Padding', back: 'Border pixels added to control output size / keep edges.' },
    { front: 'Segmentation', back: 'Assign a class label to each pixel (semantic) or instance.' },
    { front: 'OCR', back: 'Optical Character Recognition — extract text from images.' },
    { front: 'ViT idea', back: 'Vision Transformer — image patches treated like tokens with attention.' },
  ],
  9: [
    { front: 'Implement MSE', back: 'np.mean((y - y_hat) ** 2)' },
    { front: 'Implement MAE', back: 'np.mean(np.abs(y - y_hat))' },
    { front: 'ReLU', back: 'max(0, x) — simple, sparse activations.' },
    { front: 'Leaky ReLU', back: 'x if x>0 else αx — avoids dead neurons somewhat.' },
    { front: 'KNN predict', back: 'Find k nearest training points; majority vote or average.' },
    { front: 'can_shift(a,b)', back: 'True if b is a rotation of a (same length + cyclic check).' },
  ],
  10: [
    { front: 'Context window', back: 'Max tokens an LLM can attend to in one go — working memory limit.' },
    { front: 'KV Cache', back: 'Stores key/value tensors to speed autoregressive decoding.' },
    { front: 'Quantization', back: 'Lower-precision weights (INT8/INT4) for memory & speed.' },
    { front: 'RLHF', back: 'Reinforce models from human preference feedback.' },
    { front: 'MoE', back: 'Mixture of Experts — sparse routing to specialized subnetworks.' },
    { front: 'MLOps', back: 'Practices to build, deploy, monitor, and iterate ML in production.' },
  ],
}

export const INTERVIEWS = {
  1: [
    {
      q: 'Differentiate between Supervised and Unsupervised Learning.',
      tips: 'Mention labels, tasks (classification/regression vs clustering/dim-reduction), and one example each.',
      sample:
        'Supervised learning trains on labeled inputs→targets (e.g. spam detection). Unsupervised finds structure without labels (e.g. customer segmentation with k-means).',
    },
    {
      q: 'Explain Overfitting and Underfitting. How can you prevent them?',
      tips: 'Train vs test gaps; complexity; regularization; data; early stopping.',
      sample:
        'Overfitting memorizes train data; underfitting is too simple. Prevent overfit with regularization, dropout, more data, simpler models, CV. Fix underfit with richer features/models and longer training.',
    },
    {
      q: 'What is the bias-variance tradeoff?',
      tips: 'Define each term and the sweet spot.',
      sample:
        'High bias → systematic error/underfit. High variance → sensitive to train noise/overfit. We seek a balance that generalizes.',
    },
    {
      q: 'What is semi-supervised machine learning?',
      tips: 'Labeled + unlabeled mix; when labels are expensive.',
      sample:
        'Train on scarce labels plus abundant unlabeled data, often via clustering/pseudo-labeling assumptions (continuity, cluster, manifold).',
    },
  ],
  2: [
    {
      q: 'Explain how Logistic Regression differs from Linear Regression.',
      tips: 'Output type, link function, loss.',
      sample:
        'Linear regresses continuous y with (typically) MSE. Logistic models class probability with a sigmoid and cross-entropy — used for classification.',
    },
    {
      q: 'What are the assumptions of linear regression?',
      tips: 'Linearity, residual independence, homoscedasticity, normality.',
      sample:
        'Linear X–y relation; independent residuals; constant residual variance; residuals roughly normal. Residuals = y − ŷ.',
    },
    {
      q: 'How do you check for multicollinearity?',
      tips: 'Correlation matrix, VIF, unstable coefficients.',
      sample:
        'Inspect pairwise correlations and Variance Inflation Factors; drop/combine features or use ridge when VIFs are high.',
    },
    {
      q: 'Explain R-squared and adjusted R-squared.',
      tips: 'Explained variance vs penalty for extra features.',
      sample:
        'R² is fraction of variance explained. Adjusted R² penalizes adding weak predictors so it is fairer for model comparison.',
    },
  ],
  3: [
    {
      q: 'How does a Decision Tree algorithm work?',
      tips: 'Recursive splits, impurity, stopping criteria.',
      sample:
        'Recursively pick feature/threshold maximizing impurity reduction (Gini/entropy) or reducing regression error until depth/leaf constraints.',
    },
    {
      q: 'What is the difference between bagging and boosting?',
      tips: 'Parallel vs sequential; variance vs bias.',
      sample:
        'Bagging trains independent models on bootstrap samples and averages (↓variance). Boosting adds models sequentially focusing on residuals/errors (↓bias).',
    },
    {
      q: 'Explain how KNN works.',
      tips: 'Distance, k choice, curse of dimensionality.',
      sample:
        'For a query, find k nearest training points by distance and vote (class) or average (regression). Scale features; tune k; watch high dimensions.',
    },
    {
      q: 'Explain PCA. When would you use it?',
      tips: 'Variance, orthogonality, compression/visualization.',
      sample:
        'Find orthogonal directions of max variance; project to fewer components for compression, noise reduction, or plotting — not always supervised signal.',
    },
  ],
  4: [
    {
      q: 'How do you deal with missing data?',
      tips: 'MCAR/MAR/MNAR intuition; impute vs drop.',
      sample:
        'Analyze missingness pattern. Impute with mean/median/mode/model-based methods, add missing indicators, or drop if safe. Avoid leakage from test stats.',
    },
    {
      q: 'Explain Feature Scaling. Why is it needed?',
      tips: 'Distance & gradient algorithms.',
      sample:
        'Standardize/normalize so features share scale. Critical for KNN, SVM, PCA, and faster/stabler gradient descent.',
    },
    {
      q: 'How do you approach a highly imbalanced dataset?',
      tips: 'Metrics, resampling, weights, thresholds.',
      sample:
        'Prefer F1/PR-AUC over accuracy; try class weights, undersampling/oversampling/SMOTE carefully; tune decision threshold for business cost.',
    },
    {
      q: 'What is feature importance and how do you determine it?',
      tips: 'Model-based, permutation, SHAP.',
      sample:
        'Tree impurity decrease, permutation importance on validation, or SHAP values for local/global explanations — use to prune and interpret.',
    },
  ],
  5: [
    {
      q: 'Explain forward and backward propagation.',
      tips: 'Compute graph; chain rule.',
      sample:
        'Forward: compute activations/loss. Backward: backprop gradients of loss w.r.t. weights via chain rule, then optimizer updates parameters.',
    },
    {
      q: 'Explain Sigmoid, Tanh, ReLU — pros/cons.',
      tips: 'Saturation, range, dying ReLU.',
      sample:
        'Sigmoid (0,1) & Tanh (−1,1) saturate → vanishing grads. ReLU is fast/sparse but can die; LeakyReLU mitigates. Softmax for multi-class outputs.',
    },
    {
      q: 'What is batch normalization and why use it?',
      tips: 'Stabilize distributions; train speed.',
      sample:
        'Normalize activations per mini-batch (with learnable scale/shift) to stabilize training and often allow higher learning rates.',
    },
    {
      q: 'What are vanishing gradients?',
      tips: 'Deep nets, saturated activations, LSTM/ResNets.',
      sample:
        'Gradients shrink across layers so early weights barely update. Mitigate with ReLU, residual connections, better init, normalization, gated RNNs.',
    },
  ],
  6: [
    {
      q: 'What are precision, recall, and F1-score?',
      tips: 'Formulas + when each matters.',
      sample:
        'Precision=TP/(TP+FP), Recall=TP/(TP+FN), F1=harmonic mean. Prefer recall for missing disease; precision when false alarms are costly.',
    },
    {
      q: 'What is the ROC-AUC curve, and how is it interpreted?',
      tips: 'TPR vs FPR; 0.5 vs 1.',
      sample:
        'ROC plots TPR vs FPR over thresholds. AUC≈0.5 random; closer to 1 better ranking ability across thresholds.',
    },
    {
      q: 'Which CV for time-series and why?',
      tips: 'No future leakage.',
      sample:
        'Use forward-chaining / rolling origin splits so test always follows train in time — random k-fold leaks future.',
    },
    {
      q: 'MAE vs MSE vs RMSE — how choose?',
      tips: 'Outliers, interpretability, units.',
      sample:
        'MAE is robust/interpretable. MSE/RMSE punish large errors more; RMSE shares y’s units. Match metric to business cost of big mistakes.',
    },
  ],
  7: [
    {
      q: 'What are word embeddings?',
      tips: 'Dense vectors, semantics.',
      sample:
        'Dense vectors where similar words are close (Word2Vec, GloVe, contextual BERT). Capture meaning better than sparse BoW/TF-IDF alone.',
    },
    {
      q: 'Advantages of Transformers over classic seq2seq RNNs?',
      tips: 'Parallelism, long range.',
      sample:
        'Self-attention models long-range dependencies and trains in parallel, avoiding RNN sequential bottlenecks — with positional encodings.',
    },
    {
      q: 'Stemming vs lemmatization?',
      tips: 'Speed vs linguistic validity.',
      sample:
        'Stemming chops affixes quickly (may be non-words). Lemmatization maps to a valid lemma using vocabulary/morphology.',
    },
    {
      q: 'What is TF-IDF?',
      tips: 'Term frequency × inverse document frequency.',
      sample:
        'Weights terms that are frequent in a doc but rare across corpus — simple strong baseline for retrieval/classification.',
    },
  ],
  8: [
    {
      q: 'When you have a small image dataset, how train a CNN?',
      tips: 'Transfer learning + augmentation.',
      sample:
        'Start from ImageNet-pretrained weights, freeze early layers, fine-tune later layers, and use aggressive augmentation.',
    },
    {
      q: 'Object detection vs image classification?',
      tips: 'Where + what.',
      sample:
        'Classification labels the whole image. Detection predicts bounding boxes (and classes) for each object instance.',
    },
    {
      q: 'What is YOLO at a high level?',
      tips: 'Single-shot detector.',
      sample:
        'You Only Look Once: one CNN forward pass predicts boxes and class probabilities for real-time detection.',
    },
    {
      q: 'Why CNNs over plain dense nets for images?',
      tips: 'Locality, weight sharing.',
      sample:
        'Local receptive fields + shared filters slash parameters vs flattening into huge FC layers and preserve spatial structure.',
    },
  ],
  10: [
    {
      q: 'What is Model Drift and how do you detect it?',
      tips: 'Data vs concept drift; monitoring.',
      sample:
        'Performance decays as world changes. Watch feature distribution shifts (KL/PSI) and downstream metrics/labels for concept drift.',
    },
    {
      q: 'When choose RAG over Fine-Tuning?',
      tips: 'Fresh/private facts vs style/behavior.',
      sample:
        'RAG for changing/private knowledge with grounding. Fine-tune for style, format, domain jargon. Many systems combine both.',
    },
    {
      q: 'How do you mitigate LLM hallucinations?',
      tips: 'RAG, prompts, judges, guardrails.',
      sample:
        'Ground with RAG, use CoT/few-shot, self-consistency, confidence checks, and post-hoc guardrails/fact checks.',
    },
    {
      q: 'Explain Prompting vs RAG vs Fine-Tuning.',
      tips: 'Cost, freshness, control.',
      sample:
        'Prompting steers a frozen model. RAG injects retrieved context. Fine-tuning updates weights for lasting behavior — trade cost and freshness.',
    },
    {
      q: 'Design a spam detection system (sketch).',
      tips: 'Data, features, model, metrics, feedback loop.',
      sample:
        'Collect labeled mail; features (text embeddings/TF-IDF, sender reputation); train classifier; optimize precision/recall for abuse cost; monitor drift; human review loop.',
    },
  ],
}

export const CODING = {
  2: [
    {
      id: 'mse',
      title: 'Mean Squared Error',
      prompt: 'Implement mse(y_true, y_pred) — mean of squared errors. (JavaScript)',
      starter: `function mse(y_true, y_pred) {
  // TODO: return mean of (y - yhat)^2
}
`,
      solution: `function mse(y_true, y_pred) {
  const n = y_true.length;
  let s = 0;
  for (let i = 0; i < n; i++) s += (y_true[i] - y_pred[i]) ** 2;
  return s / n;
}
`,
      tests: [
        { call: 'mse([1,2,3],[1,2,3])', expected: 0 },
        { call: 'mse([1,2,3],[2,2,4])', expected: 2 / 3 },
      ],
      hint: 'Average of (yi − ŷi)² over all i.',
    },
    {
      id: 'mae',
      title: 'Mean Absolute Error',
      prompt: 'Implement mae(y_true, y_pred).',
      starter: `function mae(y_true, y_pred) {
  // TODO
}
`,
      solution: `function mae(y_true, y_pred) {
  const n = y_true.length;
  let s = 0;
  for (let i = 0; i < n; i++) s += Math.abs(y_true[i] - y_pred[i]);
  return s / n;
}
`,
      tests: [
        { call: 'mae([1,2,3],[1,2,3])', expected: 0 },
        { call: 'mae([1,2,3],[2,2,5])', expected: 1 },
      ],
      hint: 'Average of absolute residuals.',
    },
  ],
  5: [
    {
      id: 'relu',
      title: 'ReLU Activation',
      prompt: 'Implement relu(xs) for an array of numbers.',
      starter: `function relu(xs) {
  // TODO: max(0, x) for each
}
`,
      solution: `function relu(xs) {
  return xs.map((x) => Math.max(0, x));
}
`,
      tests: [{ call: 'relu([-1,0,2,3])', expected: [0, 0, 2, 3] }],
      hint: 'Negative → 0; positive unchanged.',
    },
    {
      id: 'sigmoid',
      title: 'Sigmoid',
      prompt: 'Implement sigmoid(zs) = 1 / (1 + e^{-z}) for an array.',
      starter: `function sigmoid(zs) {
  // TODO
}
`,
      solution: `function sigmoid(zs) {
  return zs.map((z) => 1 / (1 + Math.exp(-z)));
}
`,
      tests: [{ call: 'Math.round(sigmoid([0])[0] * 1e5) / 1e5', expected: 0.5 }],
      hint: 'At 0, sigmoid is 0.5.',
    },
  ],
  9: [
    {
      id: 'bigrams',
      title: 'Find Bigrams',
      prompt: 'Return adjacent lowercased word pairs across sentences.',
      starter: `function bigrams(text_list) {
  // ["Data drives everything"] -> [["data","drives"],["drives","everything"]]
}
`,
      solution: `function bigrams(text_list) {
  const result = [];
  for (const ls of text_list) {
    const words = ls.toLowerCase().split(/\\s+/);
    for (let i = 0; i < words.length - 1; i++) result.push([words[i], words[i + 1]]);
  }
  return result;
}
`,
      tests: [
        {
          call: 'bigrams(["Data drives everything"])',
          expected: [
            ['data', 'drives'],
            ['drives', 'everything'],
          ],
        },
      ],
      hint: 'Pair words[i] with words[i+1].',
    },
    {
      id: 'can_shift',
      title: 'String Rotation',
      prompt: 'can_shift(a, b) is true if b is a rotation of a.',
      starter: `function can_shift(a, b) {
  // "abid", "bida" -> true
}
`,
      solution: `function can_shift(a, b) {
  if (a.length !== b.length) return false;
  return (a + a).includes(b);
}
`,
      tests: [
        { call: 'can_shift("abid","bida")', expected: true },
        { call: 'can_shift("ab","ba")', expected: true },
        { call: 'can_shift("ab","abc")', expected: false },
      ],
      hint: 'Same length and b is substring of a+a.',
    },
    {
      id: 'precision_recall',
      title: 'Precision & Recall',
      prompt: 'Return [precision, recall] for binary y_true / y_pred arrays.',
      starter: `function precision_recall(y_true, y_pred) {
  // return [precision, recall]
}
`,
      solution: `function precision_recall(y_true, y_pred) {
  let tp = 0, fp = 0, fn = 0;
  for (let i = 0; i < y_true.length; i++) {
    if (y_true[i] === 1 && y_pred[i] === 1) tp++;
    if (y_true[i] === 0 && y_pred[i] === 1) fp++;
    if (y_true[i] === 1 && y_pred[i] === 0) fn++;
  }
  const precision = tp + fp ? tp / (tp + fp) : 0;
  const recall = tp + fn ? tp / (tp + fn) : 0;
  return [precision, recall];
}
`,
      tests: [{ call: 'precision_recall([1,0,1,1],[1,0,0,1])', expected: [1, 2 / 3] }],
      hint: 'TP/(TP+FP) and TP/(TP+FN).',
    },
  ],
  10: [
    {
      id: 'softmax',
      title: 'Softmax',
      prompt: 'Numerically stable softmax for a logits array.',
      starter: `function softmax(logits) {
  // TODO
}
`,
      solution: `function softmax(logits) {
  const m = Math.max(...logits);
  const exps = logits.map((x) => Math.exp(x - m));
  const s = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / s);
}
`,
      tests: [
        { call: 'Math.round(softmax([1,2,3]).reduce((a,b)=>a+b,0) * 1e5) / 1e5', expected: 1 },
        { call: 'Math.round(softmax([0,0])[0] * 1e5) / 1e5', expected: 0.5 },
      ],
      hint: 'Subtract max(logits) before Math.exp.',
    },
  ],
}
