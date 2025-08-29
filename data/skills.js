export const skills = [
  {
    slug: "machine-learning",
    title: "Machine Learning",
    description:
      "Foundations and advanced topics in supervised, unsupervised, and reinforcement learning with Python.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1600&q=80",
    courses: [
      {
        title: "ML Foundations with Python",
        courseSlug: "ml-foundations",
        level: "Beginner",
        duration: "12h",
        provider: "Coursera/edX",
        url: "https://www.coursera.org/",
        description:
          "Learn core ML concepts: supervised vs. unsupervised learning, model training loops, evaluation metrics, and practical workflows using Python.",
        syllabus: [
          "ML problem framing and data splits",
          "Linear/Logistic Regression",
          "Model evaluation (accuracy, ROC-AUC)",
          "Regularization and overfitting",
          "End-to-end project in notebooks",
        ],
      },
      {
        title: "Feature Engineering & Model Evaluation",
        courseSlug: "feature-engineering-model-evaluation",
        level: "Intermediate",
        duration: "10h",
        provider: "Udemy",
        url: "https://www.udemy.com/",
        description:
          "Design stronger features and evaluate models like a pro. Covers pipelines, cross‑validation, and robust metrics.",
        syllabus: [
          "Pipelines and preprocessing",
          "Handling missing values & encoding",
          "Cross‑validation strategies",
          "Hyperparameter tuning",
          "Model comparison & reporting",
        ],
      },
      {
        title: "Advanced ML: Ensembles & Interpretability",
        courseSlug: "advanced-ensembles-interpretability",
        level: "Advanced",
        duration: "16h",
        provider: "DeepLearning.AI",
        url: "https://www.deeplearning.ai/",
        description:
          "Boost performance with tree ensembles and explain model behavior with SHAP/LIME. Includes fairness and monitoring.",
        syllabus: [
          "Random Forests & Gradient Boosting",
          "XGBoost/LightGBM tuning",
          "Model interpretability (SHAP, LIME)",
          "Bias, fairness, and monitoring",
          "Production considerations",
        ],
      }
    ]
  },
  {
    slug: "programming",
    title: "Programming (Coding)",
    description:
      "Write robust, maintainable code. Master algorithms, data structures, testing, and version control.",
    image: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=1600&q=80",
    courses: [
      {
        title: "JavaScript & TypeScript Essentials",
        level: "Beginner",
        duration: "14h",
        provider: "freeCodeCamp",
        url: "https://www.freecodecamp.org/"
      },
      {
        title: "Data Structures & Algorithms",
        level: "Intermediate",
        duration: "20h",
        provider: "NeetCode / LeetCode",
        url: "https://neetcode.io/"
      },
      {
        title: "Clean Code & Testing",
        level: "Advanced",
        duration: "12h",
        provider: "PluralSight",
        url: "https://www.pluralsight.com/"
      }
    ]
  },
  {
    slug: "data-science",
    title: "Data Science",
    description:
      "From data wrangling and visualization to statistics, ML workflows, and storytelling with data.",
    image: "https://images.unsplash.com/photo-1517148815978-75f6acaaf32c?auto=format&fit=crop&w=1600&q=80",
    courses: [
      { title: "Pandas & NumPy", level: "Beginner", duration: "10h", provider: "Kaggle", url: "https://www.kaggle.com/learn" },
      { title: "Statistics for DS", level: "Intermediate", duration: "15h", provider: "edX", url: "https://www.edx.org/" },
      { title: "End-to-End DS Projects", level: "Advanced", duration: "18h", provider: "Coursera", url: "https://www.coursera.org/" }
    ]
  },
  {
    slug: "artificial-intelligence",
    title: "Artificial Intelligence",
    description:
      "Search, planning, knowledge representation, probabilistic reasoning, and intelligent agents.",
    image: "https://images.unsplash.com/photo-1497493292307-31c376b6e479?auto=format&fit=crop&w=1600&q=80",
    courses: [
      { title: "Intro to AI", level: "Beginner", duration: "8h", provider: "Udacity", url: "https://www.udacity.com/" },
      { title: "Probabilistic Graphical Models", level: "Intermediate", duration: "20h", provider: "Coursera", url: "https://www.coursera.org/" },
      { title: "Planning & Reasoning Systems", level: "Advanced", duration: "14h", provider: "edX", url: "https://www.edx.org/" }
    ]
  },
  {
    slug: "web-development",
    title: "Web Development",
    description:
      "Modern full‑stack apps with React, Next.js, APIs, databases, authentication, and deployment.",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1600&q=80",
    courses: [
      { title: "HTML/CSS/JS Essentials", level: "Beginner", duration: "10h", provider: "MDN", url: "https://developer.mozilla.org/" },
      { title: "React & Next.js", level: "Intermediate", duration: "16h", provider: "Vercel", url: "https://nextjs.org/learn" },
      { title: "Full‑stack Projects", level: "Advanced", duration: "18h", provider: "Udemy", url: "https://www.udemy.com/" }
    ]
  },
  {
    slug: "data-engineering",
    title: "Data Engineering",
    description:
      "Pipelines, warehousing, orchestration, and scalable data platforms (Airflow, dbt, Spark).",
    image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?auto=format&fit=crop&w=1600&q=80",
    courses: [
      { title: "Warehouse & SQL", level: "Beginner", duration: "12h", provider: "Mode", url: "https://mode.com/sql-tutorial" },
      { title: "Airflow & Orchestration", level: "Intermediate", duration: "14h", provider: "Astronomer", url: "https://www.astronomer.io/" },
      { title: "Streaming & Spark", level: "Advanced", duration: "20h", provider: "Confluent", url: "https://developer.confluent.io/" }
    ]
  },
  {
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    description:
      "Provisioning, CI/CD, monitoring, IaC, and cloud fundamentals (AWS/Azure/GCP).",
    image: "https://images.unsplash.com/photo-1493217465235-252dd9c0d632?auto=format&fit=crop&w=1600&q=80",
    courses: [
      { title: "Cloud Fundamentals", level: "Beginner", duration: "10h", provider: "AWS", url: "https://aws.amazon.com/training/" },
      { title: "CI/CD & Docker", level: "Intermediate", duration: "14h", provider: "GitHub", url: "https://skills.github.com/" },
      { title: "Kubernetes & Observability", level: "Advanced", duration: "18h", provider: "Google", url: "https://cloud.google.com/training" }
    ]
  },
  {
    slug: "generative-ai",
    title: "Generative AI",
    description:
      "Prompting, fine‑tuning, RAG, and building AI apps with modern LLM tooling.",
    image: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?auto=format&fit=crop&w=1600&q=80",
    courses: [
      { title: "Prompt Engineering", level: "Beginner", duration: "6h", provider: "DeepLearning.AI", url: "https://www.deeplearning.ai/" },
      { title: "RAG & Vector DBs", level: "Intermediate", duration: "12h", provider: "Pinecone", url: "https://www.pinecone.io/learn/" },
      { title: "Fine‑tuning & Agents", level: "Advanced", duration: "16h", provider: "OpenAI/Anthropic", url: "https://platform.openai.com/docs" }
    ]
  }
];
