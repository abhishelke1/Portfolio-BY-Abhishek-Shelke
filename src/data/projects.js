export const github = "https://github.com/abhishelke1";
export const linkedin = "https://www.linkedin.com/in/abhishek-shelke-it/";
export const email = "abhishelke42161@gmail.com";
export const resume = import.meta.env.BASE_URL + "Abhishek-Shelke-Resume.pdf";

export const projects = [
  {
    id: "metal",
    name: "The Metal Experts",
    category: "Web",
    kind: "Business website",
    stack: ["React", "Vite", "Tailwind CSS"],
    repository: "TheMetalExperts",
    live: "https://themetalexperts.in/en",
    description:
      "A fabrication workshop in Nashik needed a way for customers to browse designs and request a quote in English, Marathi or Hindi.",
    detail:
      "I built a filterable gallery and individual pages for eight services, from custom gates to industrial sheds. Customers can choose a design and send their requirements to the workshop over WhatsApp or email.",
    decision:
      "Each language has its own URLs. I pre-rendered the content and search metadata so a customer can share a specific service in the language they chose.",
  },
  {
    id: "upi",
    name: "UPI Ring Detector",
    category: "AI & Data",
    kind: "Academic prototype",
    stack: ["Python", "XGBoost", "GraphSAGE", "FastAPI"],
    repository: "UPI-mule-ring-Detector",
    description:
      "An investigation dashboard for spotting groups of accounts moving money together in simulated UPI transactions.",
    detail:
      "I generated synthetic examples of five patterns, including circular transfers and shared devices, then compared rules, XGBoost and a graph neural network on later dates held out from training.",
    decision:
      "I measured how much of a ring each method found alongside its score on individual accounts. The dashboard links alerts to the underlying transfers so a reviewer can trace the pattern. This is a lab experiment with no connection to a payment network.",
  },
  {
    id: "security",
    name: "Sanjivani Security",
    category: "Mobile",
    kind: "Staff scheduling",
    stack: ["Flutter", "FastAPI", "MongoDB", "Firebase"],
    repository: "Sanjivani-Security",
    description:
      "A mobile duty roster for a campus security team. Guards can check shifts and request leave in Marathi or English.",
    detail:
      "I moved the spreadsheet workflow into a Flutter app. Administrators assign guards across three shifts, track leave and find replacements for open posts. Guards can check the next day's assignment on their phones.",
    decision:
      "The weekly roster caps how many guards can take the same day off. I kept that rule in the backend and used Firebase Cloud Messaging to deliver changes.",
  },
  {
    id: "vitthaldas",
    name: "Vitthaldas",
    category: "Web",
    kind: "Jewellery store",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    repository: "Vitthaldas-Singhal-Saraf-Jewellery-Retailer",
    description:
      "An online jewellery shop where product prices change with the metal rate, weight and making charges.",
    detail:
      "I built the storefront in React and the product and account APIs in Express. Customers can follow an order from placement through delivery.",
    decision:
      "The shop can update the metal rate in one place instead of editing every item. Separate customer and admin permissions protect pricing and catalogue updates.",
  },
  {
    id: "nyay",
    name: "NyaySaathi",
    category: "AI & Data",
    kind: "Legal information",
    stack: ["Python", "JavaScript", "Amazon Bedrock", "OCR"],
    description:
      "A legal information assistant that accepts questions in English, Hindi and Marathi.",
    detail:
      "I built a retrieval pipeline that searches 17 legal documents for passages relevant to a question. Users can speak a question or scan text from a document.",
    decision:
      "I included references with answers and added a warning that recommends professional advice when the evidence is weak.",
  },
  {
    id: "shopping",
    name: "Shopping Search Assistant",
    category: "Web",
    kind: "Product search",
    stack: ["Vite", "Tailwind CSS", "FastAPI"],
    description: "A shopping search interface backed by a Python API.",
    detail:
      "I built the search screen and connected it to a FastAPI service that handles product queries.",
    decision:
      "I kept the browser client and the API in separate modules so I could change the interface and test the search service independently.",
  },
  {
    id: "recon",
    name: "RECON-X",
    category: "Backend",
    kind: "Razorpay AI Buildathon",
    stack: ["FastAPI", "PostgreSQL", "React"],
    repository: "RECON-X-Finance-Reconciliation-System",
    description:
      "A reconciliation tool that checks payment records against bank settlements and ledger entries, then flags discrepancies for review.",
    detail:
      "I built a matching pipeline that starts with transaction IDs and then checks combinations of fields, fees and settlement differences. Each decision leaves an audit entry.",
    decision:
      "Matching and financial calculations run in deterministic code. The language model explains discrepancies, and a reviewer handles uncertain cases. I tested the workflow on synthetic records.",
  },
  {
    id: "scholar",
    name: "ScholarSignal",
    category: "AI & Data",
    kind: "Machine learning lab",
    repository: "ScholarSignal",
    stack: ["Python", "scikit-learn", "Streamlit"],
    description:
      "A local lab app for exploring how a Naive Bayes model predicts student performance.",
    detail:
      "The app validates a bundled public dataset, trains a model when the session starts and explains its predictions.",
    decision:
      "I kept the dataset and training local so the exercise runs without an external AI service or API key.",
  },
  {
    id: "delivery",
    name: "Real-Time Delivery Tracking",
    category: "Backend",
    kind: "Tracking API",
    repository: "Real-Time-Delivery-Tracking-Platform",
    stack: ["Java", "Spring Boot", "Redis", "PostgreSQL"],
    description:
      "A delivery backend that pushes location and order changes from pickup to drop-off.",
    detail:
      "Drivers submit GPS updates. Redis publishes changes and WebSockets deliver them to subscribers following a specific order.",
    decision:
      "I separated driver, customer and admin permissions, validated order transitions and rate-limited incoming location updates.",
  },
  {
    id: "skillsync",
    name: "SkillSync AI",
    category: "Web",
    kind: "Job search tool",
    repository: "SkillSync-AI",
    stack: ["React", "FastAPI", "PyMuPDF"],
    description:
      "A comparison tool that finds skills mentioned in a job description and missing from a résumé.",
    detail:
      "The app extracts text from an uploaded PDF, then identifies skills in the résumé and job description.",
    decision:
      "I used a language model for text extraction and Python set operations to compare the two skill lists.",
  },
  {
    id: "maintenance",
    name: "Predictive Maintenance",
    category: "AI & Data",
    kind: "Industrial simulation",
    repository: "Predictive-Maintenance-System-for-Industrial-Equipment",
    stack: ["Python", "XGBoost", "FastAPI"],
    description:
      "A turbofan simulator that estimates how many cycles an engine has left.",
    detail:
      "I used NASA's CMAPSS dataset to replay readings from a jet engine and train an XGBoost regression model.",
    decision:
      "FastAPI serves the predictions separately from the dashboard, which shows a warning below 30 remaining cycles.",
  },
  {
    id: "documents",
    name: "AI Document Analyst",
    category: "AI & Data",
    kind: "Document search",
    repository: "AI-Document-Analyst",
    stack: ["Python", "LangChain", "ChromaDB"],
    description:
      "A PDF reader that finds passages relevant to a question and uses them to draft an answer.",
    detail:
      "I split each PDF into smaller passages, generated embeddings locally and stored them in ChromaDB.",
    decision:
      "Retrieval lets the chat interface send the most relevant passages to the model for each follow-up question.",
  },
  {
    id: "agro",
    name: "AgroEasy",
    category: "Mobile",
    kind: "Agriculture",
    repository: "AgroEasy",
    stack: ["Kotlin", "Firebase", "Android"],
    description:
      "An Android project for farmers with plant health checks, weather updates and a marketplace.",
    detail:
      "I built English and Hindi screens for signing in, checking weather and browsing agricultural products.",
    decision:
      "The mobile project combines crop information and marketplace access. The public README outlines plans for a broader farm management platform.",
  },
];
