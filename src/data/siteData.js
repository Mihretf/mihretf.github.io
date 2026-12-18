import researchSkillsImage from '../assets/project-research-skills.svg'
import fraudLambdaImage from '../assets/project-fraud-lambda.svg'
import fashionMnistImage from '../assets/project-fashion-mnist.svg'
import gridWorldImage from '../assets/project-grid-world.svg'
import topicDiscoveryImage from '../assets/project-topic-discovery.svg'
import housePriceImage from '../assets/project-house-price.svg'
import musicGenerationImage from '../assets/project-music-generation.svg'
import facialDebiasingImage from '../assets/project-facial-debiasing.svg'
import researchSkillsLightImage from '../assets/project-research-skills-light.svg'
import fraudLambdaLightImage from '../assets/project-fraud-lambda-light.svg'
import fashionMnistLightImage from '../assets/project-fashion-mnist-light.svg'
import gridWorldLightImage from '../assets/project-grid-world-light.svg'
import topicDiscoveryLightImage from '../assets/project-topic-discovery-light.svg'
import housePriceLightImage from '../assets/project-house-price-light.svg'
import musicGenerationLightImage from '../assets/project-music-generation-light.svg'
import facialDebiasingLightImage from '../assets/project-facial-debiasing-light.svg'

export const profile = {
  name: 'Mihret Fekadu',
  nickname: 'mercy',
  role: 'Computer Science student & aspiring ML researcher',
  affiliations: ['Addis Ababa University', 'INSA'],
  location: 'Addis Ababa, Ethiopia',
  // Contact links. Leave a value empty ('') to hide it on the site.
  links: {
    github: 'https://github.com/Mihretf',
    linkedin: 'https://www.linkedin.com/in/mihret-fekadu-1203b8294/',
    email: 'mihretworku94@gmail.com',
    scholar: '',
  },
  researchInterests: [
    'Random-matrix theory',
    'Anomaly detection',
    'AI research agents',
    'Large language models',
    'Low-resource languages',
    'Inclusive & fair AI',
    'Representation learning',
  ],
}

// category: 'research', 'engineering', 'deep-learning' or 'classic-ml' (used by the Projects filter).
// links: leave out github/readme for work that has no public repository.
export const projects = [
  {
    slug: 'research-skills',
    category: 'research',
    title: 'Where random-matrix theory breaks: anomaly detection as an AI-agent skill',
    image: researchSkillsImage,
    imageLight: researchSkillsLightImage,
    imageAlt: 'Eigenvalue histogram under a Marchenko–Pastur curve, with one outlier past the noise edge',
    summary:
      'Testing where an SVD anomaly detector must fail according to random-matrix theory, then packaging it as a Claude Code skill and measuring whether an AI agent does better with it.',
    tagline: 'Random-matrix theory + AI agents',
    year: '2026',
    problem:
      'When can a hidden anomaly be found in high-dimensional data, and when is it mathematically impossible? And does turning the answer into an agent skill actually make an AI agent better at the task?',
    motivation:
      'In high dimensions, pure noise also produces large singular values, so a direction that looks important may be chance. Random-matrix theory says exactly where that line sits, which makes it a precise test for my own detectors and for an AI agent using them.',
    approach:
      'I planted anomalies in synthetic data and compared an SVD detector built on the Marchenko–Pastur noise edge, a row-length baseline and a group-similarity detector against the theoretical threshold. I then wrapped the detector as a Claude Code skill, ran the same tasks with and without it, and tested the detectors on real ADBench datasets.',
    technologies: ['Python', 'NumPy', 'PyTorch', 'Claude Code'],
    challenges: [
      'Most experiments use synthetic Gaussian data with one kind of anomaly',
      'The agent evaluation is small: five tasks, with a single run of unaided Claude per task',
      'The group detector needs the anomaly count; choosing it without labels picked the right size on only one of three real datasets',
      'The noise edge has no safety margin, so pure noise occasionally triggers a false alarm',
    ],
    results: [
      'The Marchenko–Pastur theory predicted the SVD detector would break at anomaly strength ~5.95, and the measured break matched after I found and fixed a bug in my own noise estimator.',
      'In the agent-skill evaluation, v1 of the skill lost to unaided Claude on 2 of 5 tasks. I traced why: v2 fixed the edge case (0 → 19 of 20 anomalies found) but still trails on independent anomalies (4 vs 8 found).',
      'A group-similarity detector (truncated power method) catches anomalies about 1.4 strength units before SVD on synthetic data.',
      'On real ADBench data, an isolation-based group score reached precision@m of 0.99 / 1.00 / 0.87 (optdigits / musk / fraud), but only when given the true anomaly count. Guessing the count 2× too high failed on all three.',
    ],
    learnings:
      'Theory tells you where a method has to fail, and planted anomalies tell you whether your code actually reaches that limit. Measuring the agent with and without the skill showed that a skill can make an agent worse until its edge cases are handled.',
    links: {
      github: 'https://github.com/Mihretf/research-skill-library',
      readme: 'https://raw.githubusercontent.com/Mihretf/research-skill-library/main/README.md',
    },
  },
  {
    slug: 'fraud-analytics-lambda',
    category: 'engineering',
    title: 'Real-time + batch fraud analytics',
    image: fraudLambdaImage,
    imageLight: fraudLambdaLightImage,
    imageAlt: 'One event stream splitting into a fast path and a batch storage path, both feeding a dashboard',
    summary:
      'A practice Lambda architecture on simulated transactions: Kafka events flow through a Spark streaming layer and a Spark batch layer, and a FastAPI service merges both into a React dashboard.',
    tagline: 'Lambda architecture practice',
    year: '2025',
    problem:
      'How do the pieces of a streaming data system fit together end to end, and how do you combine fast, approximate results with slower, complete ones?',
    motivation:
      'I wanted hands-on experience with the full stack behind real-time analytics, from event producers to a dashboard, rather than learning each tool on its own.',
    approach:
      'Five simulated producers publish transaction events to Kafka. A Spark Structured Streaming job forwards live events to a FastAPI service and writes every event to HDFS as Parquet. A Spark batch job aggregates spend per user, and FastAPI serves both the live and batch views to a React dashboard. Everything runs in Docker on Windows.',
    technologies: ['Python', 'Kafka', 'Spark', 'HDFS', 'FastAPI', 'React', 'Docker'],
    challenges: [
      'The speed layer forwards every transaction as a fraud alert; the over-$500 rule described in the README is not applied there',
      'The dashboard’s “fraud rate” is the alert count divided by 100, not a real rate',
      'The “daily” velocity check sums each user’s spend over all time rather than per day',
      'The speed layer loads a Kafka connector built for Spark 3.5 while the requirements ask for PySpark 4.1, so the versions may not match',
      'Data is simulated, the fraud rules are simple thresholds, and there are no automated tests',
    ],
    results: [
      'Built the full flow: five producers, Kafka, a streaming layer, Parquet storage in HDFS, a batch aggregation job, a FastAPI serving layer and a React dashboard.',
      'Streaming writes keep separate checkpoints for all events and for flagged events, so each output can recover independently.',
      'Solved the Windows and Docker networking problems between Spark, HDFS and the DataNode (driver host binding, DataNode addressing, HDFS user permissions) and documented each fix.',
    ],
    learnings:
      'Wiring a streaming system together is only half the work: each layer needs its own checks, because a pipeline can run end to end and still report the wrong numbers.',
    links: {
      github: 'https://github.com/Mihretf/data-pipeline',
      readme: 'https://raw.githubusercontent.com/Mihretf/data-pipeline/main/README.md',
    },
  },
  {
    slug: 'fashion-mnist-reconstruction',
    category: 'classic-ml',
    title: 'Learning from Missing Pixels',
    image: fashionMnistImage,
    imageLight: fashionMnistLightImage,
    imageAlt: 'Pixel grid with a masked section being reconstructed',
    summary:
      'A small neural network learns to reconstruct hidden image regions from Fashion-MNIST without using class labels.',
    tagline: 'Self-supervised learning',
    year: '2026',
    problem:
      'Can a model learn useful visual structure by predicting image pixels that were deliberately hidden?',
    motivation:
      'I wanted to explore a learning task where the image itself provides the training signal, rather than relying on clothing-category labels.',
    approach:
      'I masked image patches, implemented a small neural network and its training loop from scratch, then compared reconstruction quality across mask sizes.',
    technologies: ['Python', 'NumPy', 'Pandas', 'Matplotlib'],
    challenges: [
      'Reconstructing larger hidden regions with less visual context',
      'Pixel-level error can favor blurry average predictions',
      'The experiments do not test the learned features on a separate classification task',
      'Learning rate too low (0.001); lr 0.05 reaches a test MSE of ~0.10',
    ],
    results: [
      'Training loss decreased from 0.490365 to 0.169963 over 20 epochs.',
      'Test reconstruction error increased as the mask grew from 8x8 to 16x16 pixels.',
      'The model produced plausible reconstructions without training on class labels.',
      'The model (test MSE ~0.15–0.16) does not yet beat a constant-mean baseline (~0.13).',
    ],
    learnings:
      'The model learned statistical relationships between pixels, not human-readable clothing categories. Larger missing regions made reconstruction less reliable.',
    links: {
      github: 'https://github.com/Mihretf/fashion-mnist-from-scratch',
      readme: 'https://raw.githubusercontent.com/Mihretf/fashion-mnist-from-scratch/main/readme.md',
    },
  },
  {
    slug: 'reinforcement-learning-grid-world',
    category: 'classic-ml',
    title: 'Learning to Navigate',
    image: gridWorldImage,
    imageLight: gridWorldLightImage,
    imageAlt: 'Grid-world route finding its way around obstacles to a goal',
    summary:
      'A Q-learning agent learns to navigate an obstacle-filled grid world through trial, reward, and repeated practice.',
    tagline: 'Q-learning from scratch',
    year: '2026',
    problem:
      'Can an agent learn an effective route to a goal through rewards instead of being given the correct path?',
    motivation:
      'A small grid world makes the core reinforcement-learning ideas visible: states, actions, rewards, and policies.',
    approach:
      'I built an 8x8 environment and a tabular Q-learning agent, compared it against a random baseline, and tested different exploration rates.',
    technologies: ['Python', 'NumPy', 'Q-learning', 'Matplotlib'],
    challenges: [
      'Balancing exploration of new actions with using learned actions',
      'Choosing rewards that encourage efficient paths',
      'The learned policy is evaluated on one fixed grid layout',
    ],
    results: [
      'The trained agent reached a 100% success rate in the recorded later training episodes.',
      'A random-agent baseline reached the goal in 10% of episodes.',
      'Exploration settings changed convergence speed and final path efficiency.',
    ],
    learnings:
      'A baseline and controlled comparisons make learning measurable; results from a fixed grid should not be generalized to different maps.',
    links: {
      github: 'https://github.com/Mihretf/reinforcement-learning-from-scratch',
      readme: 'https://raw.githubusercontent.com/Mihretf/reinforcement-learning-from-scratch/main/README.md',
    },
  },
  {
    slug: 'document-topic-discovery',
    category: 'classic-ml',
    title: 'Document Topic Discovery',
    image: topicDiscoveryImage,
    imageLight: topicDiscoveryLightImage,
    imageAlt: 'News articles grouped into colored topic clusters',
    summary:
      'An unsupervised learning study that uses TF-IDF and K-Means to explore topic structure in AG News.',
    tagline: 'TF-IDF + K-Means',
    year: '2026',
    problem:
      'Can clustering discover useful topics in news articles without seeing the human-assigned category labels?',
    motivation:
      'I wanted to compare machine-discovered groupings with the dataset taxonomy and see where the model reveals finer-grained topics.',
    approach:
      'I implemented text preprocessing, TF-IDF vectorization, and K-Means from scratch, then inspected clusters with representative documents, PCA plots, and label comparisons.',
    technologies: ['Python', 'TF-IDF', 'K-Means', 'PCA'],
    challenges: [
      'Building a sparse text representation for 120,000 documents',
      'Interpreting overlapping clusters without overclaiming separation',
      'Distinguishing semantic coherence from geometric separation',
    ],
    results: [
      'Sports and business/oil topics formed coherent clusters in the experiments.',
      'A software-focused cluster and more specific world-news subtopics emerged at higher K values.',
      'PCA plots and near-zero silhouette scores showed substantial overlap between documents.',
    ],
    learnings:
      'Cluster interpretation needs more than one metric: representative documents and top terms helped explain groups that silhouette scores alone could not.',
    links: {
      github: 'https://github.com/Mihretf/kmeans-clustering-from-scratch',
      readme: 'https://raw.githubusercontent.com/Mihretf/kmeans-clustering-from-scratch/main/Readme.md',
    },
  },
  {
    slug: 'house-price-regression',
    category: 'classic-ml',
    title: 'House Price Prediction',
    image: housePriceImage,
    imageLight: housePriceLightImage,
    imageAlt: 'House illustration beside a rising regression line',
    summary:
      'A from-scratch linear regression study of how seven housing features work together to predict prices.',
    tagline: 'Linear regression + gradient descent',
    year: '2026',
    problem:
      'Can a small linear model learn useful house-price estimates from measurable property features?',
    motivation:
      'I wanted to understand the full learning process directly, from inspecting the data to evaluating predictions and regularization.',
    approach:
      'I implemented prediction, mean squared error, gradients, gradient descent, test evaluation, and L2 regularization without a prebuilt regression estimator.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
    challenges: [
      'Features use different scales, so weights are not directly comparable',
      'Unscaled features forced a tiny learning rate, so gradient descent stopped well short of the optimum',
      'Testing regularization without confusing smaller weights with better predictions',
    ],
    results: [
      'Gradient descent did not fully converge on the unscaled features: it reached a test RMSE of about 33,147, while the closed-form solution reaches about 10,246.',
      'Using all seven features reduced test RMSE from about 40,425 to about 33,147 compared with the single-feature model.',
      'A very strong L2 penalty increased test error in the recorded comparison.',
      'The dataset contained 1,000 records and had no missing or duplicate rows.',
    ],
    learnings:
      'Features that look weak individually can still help in combination, and a falling loss curve is not proof of convergence: comparing against the closed-form solution showed how far gradient descent still had to go.',
    links: {
      github: 'https://github.com/Mihretf/house-price-regression-from-scratch',
      readme: 'https://raw.githubusercontent.com/Mihretf/house-price-regression-from-scratch/main/README.md',
    },
  },
  {
    slug: 'lstm-music-generation',
    category: 'deep-learning',
    title: 'LSTM Music Generation',
    image: musicGenerationImage,
    imageLight: musicGenerationLightImage,
    imageAlt: 'Musical notes flowing across a staff',
    summary:
      'A character-level LSTM learns patterns in Irish tunes written in ABC notation and generates new notation that can be rendered as audio.',
    tagline: 'MIT 6.S191 coursework (extended)',
    year: '2026',
    problem:
      'Can a sequence model learn patterns in written music notation well enough to generate a plausible continuation?',
    motivation:
      'I wanted to explore how a language-modeling approach can learn from symbolic music notation and generate new musical sequences.',
    approach:
      'I encoded ABC notation as character IDs, trained an embedding-LSTM model to predict the next character, then sampled new notation and converted the generated tunes to audio.',
    technologies: ['Python', 'TensorFlow', 'LSTM', 'ABC notation'],
    challenges: [
      'Generated notation can be locally plausible but structurally imperfect',
      'The training loss does not measure musical quality or generalization to unseen tunes',
      'Generation is stochastic, so different runs can produce different notation',
    ],
    results: [
      'The dataset contained 817 tunes and 83 unique characters.',
      'The model trained for 3,000 iterations with a decreasing training-loss curve.',
      'Generated output was parsed into five snippets and rendered as audio.',
    ],
    learnings:
      'A character-level model can learn patterns in symbolic music, but falling training loss and playable output are not substitutes for held-out evaluation or a measure of musical quality.',
    links: {
      github: 'https://github.com/Mihretf/deep-learning-projects/tree/main/lab1',
      readme: 'https://raw.githubusercontent.com/Mihretf/deep-learning-projects/main/lab1/README.%20md',
    },
  },
  {
    slug: 'facial-debiasing-db-vae',
    category: 'deep-learning',
    title: 'Facial Debiasing with a DB-VAE',
    image: facialDebiasingImage,
    imageLight: facialDebiasingLightImage,
    imageAlt: 'Balanced set of abstract portrait silhouettes',
    summary:
      'A face-detection study comparing a CNN baseline with a DB-VAE that combines classification, reconstruction, and adaptive sampling.',
    tagline: 'MIT 6.S191 coursework (extended)',
    year: '2026',
    problem:
      'Can a face detector learn a more representative decision boundary when it also learns a latent representation and samples underrepresented examples more often?',
    motivation:
      'I wanted to examine how uneven representation in training data can affect model behavior across demographic groups.',
    approach:
      'I compared a standard convolutional face classifier with a de-biased variational autoencoder, using classification and reconstruction objectives with adaptive sampling and held-out evaluation.',
    technologies: ['Python', 'PyTorch', 'CNN', 'Variational autoencoder'],
    challenges: [
      'Overall accuracy alone can hide uneven errors across groups',
      'The image-level split does not guarantee identity-level independence',
      'The demographic examples are too small to support reliable subgroup fairness claims',
    ],
    results: [
      'The dataset contains 109,914 labeled 64 × 64 RGB face and non-face images.',
      'The notebook defines held-out metrics including precision, recall, specificity, F1, ROC AUC, and confusion matrices.',
      'Saved model outputs predate the current held-out split, so the notebook must be rerun before reporting updated performance.',
    ],
    learnings:
      'Fairness claims require careful evaluation design: held-out metrics, sample sizes, and the split protocol all matter, and a small set of group examples is not a fairness certification.',
    links: {
      github:
        'https://github.com/Mihretf/deep-learning-projects/tree/main/lab2/part2_facial_debiasing',
      readme:
        'https://raw.githubusercontent.com/Mihretf/deep-learning-projects/main/lab2/part2_facial_debiasing/documentation.md',
    },
  },
]

// Shown on the home page timeline, left (now) to right (future).
// status: 'now' renders gold; 'future' renders blue with a dashed ring.
// icon: one of 'graduation', 'briefcase', 'code', 'research', 'goal'.
export const milestones = [
  {
    stage: 'Studying',
    status: 'now',
    icon: 'graduation',
    title: 'Computer Science',
    subtitle: 'Addis Ababa University',
    description:
      'Junior-year B.Sc. student building foundations in computer science and machine learning.',
    link: { label: 'About me', href: '/about' },
  },
  {
    stage: 'Working',
    status: 'now',
    icon: 'briefcase',
    title: 'INSA',
    subtitle: 'System developer',
    description: 'Working full-time as a system developer at INSA.',
  },
  {
    stage: 'Building',
    status: 'now',
    icon: 'code',
    title: 'ML from scratch',
    subtitle: `${projects.length} projects so far`,
    description:
      'Implementing models by hand, from regression and Q-learning to LSTMs and variational autoencoders.',
    link: { label: 'See projects', href: '/projects' },
  },
  {
    stage: 'Next',
    status: 'future',
    icon: 'research',
    title: 'Undergraduate research',
    subtitle: 'Language models & NLP',
    description: 'Research on language models and NLP for under-served languages.',
    link: { label: 'Current research project', href: '/projects/research-skills' },
  },
  {
    stage: 'Goal',
    status: 'future',
    icon: 'goal',
    title: 'PhD in ML / NLP',
    subtitle: 'Inclusive language AI',
    description: 'Making large language models useful and inclusive across communities.',
    link: { label: 'Get in touch', href: '/contact' },
  },
]

export const personalDetails = {
  work: [
    'System developer at INSA (full-time)',
  ],
  education: [
    'B.Sc. in Computer Science, Addis Ababa University (junior year, in progress)',
    'Planning to pursue a PhD focused on language models and NLP',
  ],
  skills: {
    'Languages & tools': ['Python', 'JavaScript', 'React', 'Git'],
    'ML & data': ['NumPy', 'Pandas', 'PyTorch', 'TensorFlow', 'Matplotlib'],
    'Methods built from scratch': [
      'Gradient descent & regression',
      'Q-learning',
      'K-Means & TF-IDF',
      'LSTMs',
      'Variational autoencoders',
    ],
  },
  interests: [
    'Reading deeply',
    'Designing calm, useful interfaces',
    'Learning in public',
    'Building tools that help people reason better',
  ],
}
