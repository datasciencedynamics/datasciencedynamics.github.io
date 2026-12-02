// One entry per service. Each entry becomes a page at /services/<slug>/
// (src/pages/services/[slug].astro) and a card on the home page.
// Keep claims factual: examples link to public work only.

export interface Service {
  slug: string;
  /** Short name used on cards, nav, and breadcrumbs. */
  name: string;
  /** Page <h1>. Written around what a buyer would search for. */
  heading: string;
  /** <title> tag (keep under ~60 characters). */
  metaTitle: string;
  /** Meta description (keep under ~155 characters). */
  metaDescription: string;
  /** One-sentence summary shown on the home page card. */
  summary: string;
  /** Opening paragraphs. */
  intro: string[];
  /** "When this helps": problems the service solves. */
  problems: string[];
  /** How we work, in order. */
  approach: { title: string; body: string }[];
  /** What the client receives. */
  deliverables: string[];
  /** Why us. */
  why: string[];
  /** A real, public example of this kind of work. */
  example: { title: string; body: string; href?: string; linkText?: string };
}

export const services: Service[] = [
  {
    slug: "machine-learning",
    name: "Machine learning",
    heading: "Machine learning consulting: models that are tested before they ship",
    metaTitle: "Machine Learning Consulting | Data Science Dynamics",
    metaDescription:
      "Classification, regression, and forecasting models built end to end, benchmarked against baselines, validated, and delivered as reproducible pipelines.",
    summary:
      "Classification, regression, and forecasting models matched to your data and problem, benchmarked against baselines before they ship.",
    intro: [
      "We build machine learning models end to end: feature engineering, model selection, tuning, evaluation, and a pipeline your team can rerun. The goal is the right model for your problem, proven to work on data it has not seen, rather than the most fashionable one.",
      "Every project starts by asking what a simple baseline already achieves. If a more complex model cannot clearly beat it, you should not be paying to maintain one.",
    ],
    problems: [
      "You have historical data and a decision you want to predict or automate: churn, demand, risk, pricing, or classification of incoming records.",
      "A model already exists, but nobody can say how well it really performs or whether it still holds up on new data.",
      "Results came from a one-off notebook and cannot be reproduced, audited, or handed to another team.",
    ],
    approach: [
      {
        title: "Frame the problem",
        body: "Agree on the target, the decision it supports, and the metric that reflects real cost: precision, recall, calibration, or forecast error.",
      },
      {
        title: "Baseline first",
        body: "Fit a naive baseline and a simple interpretable model, so every later gain is measured against something concrete.",
      },
      {
        title: "Systematic selection and tuning",
        body: "Compare candidate model families with cross-validation and automated tuning, instead of hand-tuning a favorite.",
      },
      {
        title: "Validate honestly",
        body: "Hold out data by time or group where it matters, check calibration and subgroup performance, and look for leakage before anything ships.",
      },
      {
        title: "Package for handoff",
        body: "Deliver a versioned, documented pipeline that retrains and scores the same way every time.",
      },
    ],
    deliverables: [
      "Predictive models for classification, regression, and forecasting, matched to your data and problem",
      "A written evaluation report: metrics, baselines, calibration, and where the model is weakest",
      "Reproducible training and scoring pipelines with experiment tracking",
      "Deployment-ready code that fits into your existing workflow",
      "A walkthrough session so your team can maintain and retrain it",
    ],
    why: [
      "We benchmark candidate approaches against each other rather than defaulting to a favorite",
      "Every model is measured against naive baselines, so you never pay for complexity that does not earn its keep",
      "Built on our own open-source tooling (model_tuner, model_metrics) for systematic, auditable tuning and evaluation",
      "The same evaluation standard we hold in peer-reviewed research",
    ],
    example: {
      title: "Example: collision injury prediction from public data",
      body: "Using the City of Beverly Hills' open collision records, we built a model that predicts whether a reported collision involves injury, along with an interactive demo for exploring the predictions.",
      href: "https://apps.datasciencedynamics.com",
      linkText: "See our live apps",
    },
  },
  {
    slug: "exploratory-data-analysis",
    name: "Exploratory data analysis",
    heading: "Exploratory data analysis: know what is in your data before you build on it",
    metaTitle: "Exploratory Data Analysis Services | Data Science Dynamics",
    metaDescription:
      "Data profiling, quality audits, anomaly detection, and publication-quality visualization from the authors of the open-source EDA Toolkit for Python.",
    summary:
      "Statistical summaries, anomaly detection, and visualization that tell you what is in the data before anything is built on it.",
    intro: [
      "Most failed analytics projects fail at the data, not the model. Exploratory data analysis (EDA) is the step that catches missing values, broken joins, skewed distributions, leakage, and outliers before they turn into wrong answers.",
      "We wrote EDA Toolkit, an open-source Python library for reproducible exploratory analysis, and a textbook on the subject under contract with Taylor & Francis (CRC Press). We apply the same workflow to your data.",
    ],
    problems: [
      "You have a new dataset and need to know whether it can support the analysis or model you have in mind.",
      "Reports disagree with each other and nobody is sure which numbers are right.",
      "You are about to start a modeling project and want the data issues found now, not after launch.",
    ],
    approach: [
      {
        title: "Profile",
        body: "Summarize every field: types, missingness, ranges, cardinality, and distributions.",
      },
      {
        title: "Audit quality",
        body: "Find duplicates, impossible values, inconsistent codes, and broken relationships between tables.",
      },
      {
        title: "Explore relationships",
        body: "Correlations, group comparisons, and multivariate views that show what actually drives the outcome you care about.",
      },
      {
        title: "Document",
        body: "Every transformation and decision is recorded, so the analysis can be rerun and defended.",
      },
    ],
    deliverables: [
      "A data profile and quality audit with prioritized cleaning recommendations",
      "Anomaly and outlier findings with context on which ones matter",
      "Publication-ready or dashboard-ready visualizations",
      "Reproducible notebooks or scripts that regenerate every figure and table",
    ],
    why: [
      "Authors of EDA Toolkit, an open-source Python library for exploratory analysis",
      "EDA textbook under contract with Taylor & Francis (CRC Press)",
      "Taught EDA as a hands-on tutorial at JupyterCon 2025",
      "Best Poster Award for reproducible EDA frameworks at a 2026 data science conference",
    ],
    example: {
      title: "Example: EDA Toolkit",
      body: "Our open-source library standardizes profiling, missing-data analysis, distribution plots, and cross-tabulations in a few function calls, so exploratory work is consistent across projects and easy to reproduce.",
      href: "https://lshpaner.github.io/eda_toolkit_docs",
      linkText: "Read the EDA Toolkit docs",
    },
  },
  {
    slug: "data-engineering-bi",
    name: "Data engineering & BI",
    heading: "Data engineering and BI dashboards your team will actually use",
    metaTitle: "Data Engineering & BI Dashboards | Data Science Dynamics",
    metaDescription:
      "ETL pipelines, data warehouse design, automated data-quality checks, and Tableau or Python dashboards built for reliability and handoff.",
    summary:
      "ETL pipelines, warehouses, and dashboards built for reliability, so the numbers are current and people actually use them.",
    intro: [
      "Good analysis starts with clean, reliable data. We build the pipelines, warehouses, and dashboards that move your data from raw and scattered to structured, trustworthy, and ready to act on.",
      "We design dashboards around the decisions people make with them, and we add automated checks so bad data is caught before it reaches a report.",
    ],
    problems: [
      "Reports are built by hand in spreadsheets every week and break when someone is out.",
      "Data lives in several systems and nobody has a single, trusted view.",
      "Dashboards exist, but people do not trust or use them.",
    ],
    approach: [
      {
        title: "Map the sources",
        body: "Inventory where the data lives, how often it changes, and who owns it.",
      },
      {
        title: "Build the pipeline",
        body: "Scheduled ETL or ELT jobs in SQL and Python that ingest, clean, and transform the data the same way every time.",
      },
      {
        title: "Model for analysis",
        body: "Warehouse tables designed around the questions the business asks, not the shape of the source systems.",
      },
      {
        title: "Dashboards and checks",
        body: "Dashboards built around specific decisions, plus automated validation that flags problems before they reach a report.",
      },
    ],
    deliverables: [
      "ETL and ELT pipelines that run on a schedule",
      "Data warehouse design and modeling for analytics",
      "Interactive Tableau, Dash, or other BI dashboards",
      "Automated data-quality checks and alerts",
      "Documented SQL, Python, and R workflows built to hand off",
    ],
    why: [
      "Years of hands-on experience in data warehousing and large-scale data management",
      "Production BI and reporting practice: dashboards, ETL workflows, and validation pipelines",
      "Reproducible, well-documented builds you can maintain after we leave",
      "We build and host our own live data apps",
    ],
    example: {
      title: "Example: Litecoin Network Pulse",
      body: "A live dashboard that pulls public Litecoin network data on a schedule, transforms it, and presents network activity and trends in an interactive app.",
      href: "https://apps.datasciencedynamics.com",
      linkText: "Open our apps",
    },
  },
  {
    slug: "custom-tools",
    name: "Custom tool development",
    heading: "Custom Python tools and libraries, built to production standards",
    metaTitle: "Custom Python Library Development | Data Science Dynamics",
    metaDescription:
      "Custom Python packages, model diagnostics, explainability, and automated evaluation pipelines: documented, tested, and open-source ready.",
    summary:
      "Python libraries, model diagnostics, and automated evaluation pipelines built to production standards and documented for handoff.",
    intro: [
      "When the same analysis is repeated by hand across projects, it should be a tool. We design and build Python libraries, analytical frameworks, and automated pipelines for your workflows, documented and tested so they outlive the people who wrote them.",
      "We maintain several open-source Python libraries ourselves, so we build your tools to the same standard: packaged, versioned, documented, and covered by tests.",
    ],
    problems: [
      "Each analyst has their own version of the same scripts, and results differ between them.",
      "A large research or analytics codebase has grown too tangled to change safely.",
      "You need model evaluation, explainability, or reporting to run the same way on every project.",
    ],
    approach: [
      {
        title: "Find the repeated work",
        body: "Identify the analysis steps your team repeats and agree on what the tool should and should not do.",
      },
      {
        title: "Design the interface",
        body: "A small, clear API that matches how your team already works.",
      },
      {
        title: "Build and test",
        body: "Packaged code with tests, type hints, and continuous integration.",
      },
      {
        title: "Document and release",
        body: "Docs with worked examples, versioned releases, and optional publication to PyPI.",
      },
    ],
    deliverables: [
      "Custom Python packages, documented and tested",
      "Model diagnostics that show where a model breaks",
      "Explainability built in, so you see why a model made a call",
      "Automated evaluation pipelines with statistical rigor",
      "Experiment tracking and model versioning",
    ],
    why: [
      "Authors of open-source libraries including EDA Toolkit, model_tuner, and model_metrics",
      "Refactored 3,800+ line codebases into clean, modular architectures",
      "Open-source mindset: documented, tested, and reusable",
      "Tools designed for researchers and practitioners alike",
    ],
    example: {
      title: "Example: our open-source libraries",
      body: "EDA Toolkit, model_tuner, and model_metrics are Python packages we built and maintain for exploratory analysis, systematic model tuning, and model evaluation. Each is documented and published for anyone to install.",
      href: "https://lshpaner.github.io/eda_toolkit_docs",
      linkText: "See EDA Toolkit",
    },
  },
  {
    slug: "training",
    name: "Training & education",
    heading: "Data science training and workshops for teams",
    metaTitle: "Data Science Training & Python Workshops | Data Science Dynamics",
    metaDescription:
      "Hands-on Python, statistics, and machine learning workshops for teams, taught by university adjunct faculty and JupyterCon tutorial presenters.",
    summary:
      "Workshops and university-level courses in statistics, Python, and machine learning, taught by people who teach for a living.",
    intro: [
      "We teach statistics, Python, and machine learning as university adjunct faculty, and we bring the same material to teams. Every session is built around real data and hands-on exercises, so people leave able to do the work, not just describe it.",
      "Sessions range from a half-day workshop to a multi-week course, for beginners through practicing analysts.",
    ],
    problems: [
      "Your analysts know spreadsheets and want to move to Python.",
      "Your team builds models but is unsure how to evaluate or validate them properly.",
      "You need a course or curriculum designed for a program or department.",
    ],
    approach: [
      {
        title: "Assess the starting point",
        body: "A short survey or conversation to set the level and goals.",
      },
      {
        title: "Tailor the material",
        body: "Examples and exercises built on data that looks like yours.",
      },
      {
        title: "Teach hands-on",
        body: "Live coding in Jupyter, with exercises after every concept.",
      },
      {
        title: "Leave materials behind",
        body: "Notebooks, slides, and reference code the team keeps.",
      },
    ],
    deliverables: [
      "Data science fundamentals: from statistics to machine learning",
      "Hands-on Python workshops",
      "Team training on predictive modeling and analytics",
      "University-level course design and curriculum development",
      "Conference-style tutorial sessions",
    ],
    why: [
      "Active adjunct faculty teaching graduate data science and AI courses",
      "Teaching experience across data analytics, statistics, and machine learning",
      "Curriculum grounded in current industry practice, not just textbooks",
      "Project-based, hands-on learning",
    ],
    example: {
      title: "Example: JupyterCon 2025 tutorial",
      body: "We taught a hands-on tutorial at JupyterCon 2025 on streamlining exploratory data analysis in Jupyter, built around our EDA Toolkit library.",
      href: "https://jupytercon2025.sched.com/event/28H3P/eda-toolkit-tutorial-on-streamlining-exploratory-data-analysis-in-jupyter-leon-shpaner-ucla-health-oscar-gil-university-of-california-riverside",
      linkText: "View the session",
    },
  },
  {
    slug: "research-collaboration",
    name: "Research collaboration",
    heading: "Research collaboration: methodology and machine learning for applied studies",
    metaTitle: "Research Collaboration & Statistical Methodology | Data Science Dynamics",
    metaDescription:
      "Study design, temporal validation, survival analysis, causal inference, and machine learning for academic and applied research teams, through publication.",
    summary:
      "Study design, methodology, and machine learning for academic and applied research teams, from question to publication.",
    intro: [
      "We partner with academic institutions and research teams on complex analytical problems. From study design through publication, we bring methodological rigor and machine learning experience to collaborative projects.",
      "Our own research covers prediction and validation methods, algorithmic fairness, conflict-event data, and reproducible analysis frameworks.",
    ],
    problems: [
      "Your study needs a validation strategy that holds up to peer review.",
      "You have time-dependent data and need to avoid leakage between training and evaluation.",
      "You want a methods collaborator for survival analysis, causal inference, or machine learning.",
    ],
    approach: [
      {
        title: "Design",
        body: "Clarify the research question, outcome definitions, and the validation design before any modeling.",
      },
      {
        title: "Analyze",
        body: "Implement the methods in reproducible code, with sensitivity analyses where they matter.",
      },
      {
        title: "Report",
        body: "Write methods and results sections, figures, and supplementary material to journal standards.",
      },
      {
        title: "See it through",
        body: "Support through peer review and revisions, including co-authorship where appropriate.",
      },
    ],
    deliverables: [
      "Co-designed analytical frameworks for applied and social science research",
      "Machine learning applied to conflict and social science data",
      "Temporal validation strategies for time-sensitive research questions",
      "Statistical methodology support (survival analysis, causal inference)",
      "Co-authorship and support through the full publication process",
    ],
    why: [
      "Peer-reviewed publications in machine learning and applied research",
      "Experience with ACLED conflict-event data and geospatial analysis",
      "Rigorous temporal validation and leakage prevention",
      "We integrate with your team rather than working in isolation",
    ],
    example: {
      title: "Example: Best Poster Award, 2026",
      body: "Our poster on reproducible exploratory data analysis frameworks won Best Poster at the 2026 Pediatric and Lifespan Data Science Conference.",
      href: "/choc-2026/",
      linkText: "See the poster",
    },
  },
];
