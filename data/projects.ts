import type { Project } from "@/types/project";

/**
 * Single source of truth for every project shown on the site.
 * Add, remove, or edit entries here only — never inside
 * ProjectCard, /projects, or /projects/[slug].
 *
 * `featured: true` controls inclusion in the homepage section.
 * `slug` must be unique — it drives the /projects/[slug] route.
 */

export const projects: Project[] = [
  {
    slug: "aws-cicd-pipeline",

    title: "AWS CI/CD Pipeline with Jenkins",

    shortDescription:
      "Automated software deployment using Jenkins hosted on AWS EC2.",

    techStack: [
      "AWS",
      "EC2",
      "Jenkins",
      "GitHub",
      "Ubuntu",
      "Bash"
    ],

    githubUrl: "https://github.com/Abuzzi-Geo/Devops_Pipeline_Setup",

    liveUrl: "",

    featured: true,

    detail: {
      overview:
        "Designed and implemented a CI/CD pipeline using Jenkins on AWS EC2 to automate software builds and deployments.",

      problem:
        "Manual deployments were repetitive and prone to errors.",

      solution:
        "Integrated GitHub with Jenkins and configured secure AWS infrastructure to automate application delivery.",

      architectureDiagram: "",

      features: [
        "Automated build pipeline",
        "GitHub integration",
        "Secure SSH access",
        "IAM role configuration"
      ],

      challenges: [
        "Configuring Jenkins",
        "Managing AWS permissions",
        "Debugging deployment workflows"
      ],

      lessonsLearned: [
        "Jenkins automation",
        "AWS infrastructure management",
        "Linux server administration",
        "CI/CD best practices"
      ],

      engineeringImpact: [
        "Reduced manual deployment effort.",
        "Improved deployment consistency.",
        "Created a reusable CI/CD workflow."
      ]
    },

    screenshots: [],

    seo: {
      description:
        "AWS CI/CD Pipeline using Jenkins, GitHub, and EC2."
    }
  },
  
{
  slug: "sports-equipment-ecommerce",

  title: "Sports Equipment E-Commerce Platform",

  shortDescription:
    "A full-stack e-commerce platform built with Flask and MySQL, enabling customers to browse sports equipment, place orders, manage payments, and track deliveries through a role-based system.",

  techStack: [
    "Python",
    "Flask",
    "MySQL",
    "HTML",
    "CSS",
    "JavaScript",
    "Jinja2",
    "mysql-connector-python",
    "Git",
    "GitHub"
  ],

  githubUrl: "https://github.com/Abuzzi-Geo/Sports_Equipment_Ecommerce",

  liveUrl: "",

  featured: true,

  detail: {
    overview:
      "Developed a full-stack sports equipment e-commerce platform using Flask and MySQL that supports product management, secure user authentication, order processing, payments, inventory management, and delivery tracking through dedicated user roles.",

    problem:
      "Managing sports equipment sales manually is time-consuming and inefficient for both customers and administrators. Customers require a centralized platform to browse products, place orders, and track purchases while administrators need efficient inventory and order management.",

    solution:
      "Built a role-based web application that enables customers to purchase sports equipment online while providing administrators, vendors, couriers, and staff with dedicated dashboards to manage products, orders, inventory, payments, and deliveries.",

    architectureDiagram: "",

    features: [
      "Customer registration and authentication",
      "Product catalog with categories and brands",
      "Shopping cart and order management",
      "Secure payment management",
      "Inventory and vendor management",
      "Courier and delivery tracking",
      "Role-based access for customers, staff, vendors, and administrators",
      "Complaint management system",
      "Product image upload support"
    ],

    challenges: [
      "Designing a normalized MySQL database",
      "Managing multiple user roles and permissions",
      "Implementing secure authentication and session management",
      "Building complex order and payment workflows",
      "Handling product uploads and database integration"
    ],

    lessonsLearned: [
      "Developing scalable Flask applications",
      "Database design using MySQL",
      "Writing efficient SQL queries without an ORM",
      "Session and authentication management",
      "Building modular MVC-style web applications",
      "End-to-end e-commerce application development"
    ],

    engineeringImpact: [
      "Developed a complete multi-role e-commerce platform.",
      "Implemented end-to-end product ordering and payment workflows.",
      "Applied relational database design and SQL best practices.",
      "Strengthened backend development and full-stack engineering skills."
    ]
  },

  screenshots: [],

  seo: {
    description:
      "Sports Equipment E-Commerce Platform built using Flask, MySQL, and Python with role-based management, online ordering, payments, and inventory management."
  }
},

{
  slug: "ai-based-rag-chatbot",

  title: "AI-Based RAG Chatbot for Student Support",

  shortDescription:
    "An AI-powered Retrieval-Augmented Generation (RAG) chatbot that answers student queries about admissions, fees, attendance, placements, and college policies using a custom knowledge base.",

  techStack: [
    "Python",
    "RAG",
    "LLM",
    "LangChain",
    "Vector Database",
    "Git",
    "GitHub"
  ],

  githubUrl: "https://github.com/Abuzzi-Geo/AI-Based-RAG-Chatbot",

  liveUrl: "",

  featured: true,

  detail: {
    overview:
      "Developed an AI-powered Retrieval-Augmented Generation chatbot to assist students by providing accurate answers to questions related to college policies, admissions, fees, attendance, placements, and other academic information through a domain-specific knowledge base.",

    problem:
      "Students often struggle to find accurate and up-to-date information because college policies and academic details are scattered across multiple documents and websites.",

    solution:
      "Built a Retrieval-Augmented Generation (RAG) chatbot that retrieves relevant information from a knowledge base before generating responses, ensuring context-aware and reliable answers for student queries.",

    architectureDiagram: "",

    features: [
      "Natural language question answering",
      "Retrieval-Augmented Generation (RAG)",
      "College knowledge base integration",
      "Context-aware AI responses",
      "Fast information retrieval",
      "Domain-specific chatbot for students"
    ],

    challenges: [
      "Preparing and organizing the knowledge base",
      "Improving retrieval accuracy",
      "Reducing AI hallucinations",
      "Optimizing response relevance"
    ],

    lessonsLearned: [
      "Retrieval-Augmented Generation architecture",
      "Prompt engineering",
      "Large Language Model integration",
      "Vector embeddings and semantic search",
      "Building domain-specific AI assistants"
    ],

    engineeringImpact: [
      "Improved accessibility of college information for students.",
      "Reduced manual effort in answering repetitive student queries.",
      "Demonstrated practical implementation of modern AI and RAG techniques.",
      "Built a scalable foundation for institutional AI assistants."
    ]
  },

  screenshots: [],

  seo: {
    description:
      "AI-Based Retrieval-Augmented Generation chatbot for answering student queries about college policies, admissions, fees, attendance, and placements."
  }
},

{
  slug: "customer-churn-prediction",

  title: "Customer Churn Prediction Using AI",

  shortDescription:
    "A full-stack machine learning application that predicts customer churn using Logistic Regression, providing real-time risk analysis through an interactive React dashboard.",

  techStack: [
    "Python",
    "Flask",
    "React",
    "Pandas",
    "NumPy",
    "Joblib",
    "Machine Learning",
    "Git",
  ],

  githubUrl: "https://github.com/Abuzzi-Geo/Customer_Churn_Prediction_Using_AI",

  liveUrl: "",

  featured: true,

  detail: {
    overview:
      "Developed a full-stack AI application that predicts customer churn using a Logistic Regression model trained on customer behavioral data. The application provides an interactive dashboard where users can input customer details and instantly receive churn probability, prediction results, and risk classification through a responsive web interface.",

    problem:
      "Customer retention is a major business challenge, and manually identifying customers likely to leave is difficult due to multiple influencing factors such as contract type, tenure, monthly charges, and support history.",

    solution:
      "Built an end-to-end machine learning solution that combines a Flask REST API, a Scikit-learn prediction model, and a React frontend to generate real-time churn predictions. The application analyzes customer attributes and classifies churn risk as Safe, Moderate, or High Risk.",

    architectureDiagram: "",

    features: [
      "Customer churn prediction using Logistic Regression",
      "Interactive React dashboard with real-time predictions",
      "REST API built with Flask",
      "Probability-based risk classification",
      "Dynamic visual risk indicator",
      "Responsive glassmorphism user interface",
      "Machine learning model trained on customer behavioral data"
    ],

    challenges: [
      "Generating realistic synthetic training data",
      "Preprocessing customer features for model training",
      "Integrating the ML model with a Flask REST API",
      "Synchronizing React frontend with backend predictions",
      "Designing an intuitive visualization for prediction results"
    ],

    lessonsLearned: [
      "Machine learning model development using Scikit-learn",
      "Feature engineering and data preprocessing",
      "Building RESTful APIs with Flask",
      "Frontend-backend integration using React",
      "Deploying AI models within web applications",
      "Visualizing prediction confidence and business insights"
    ],

    engineeringImpact: [
      "Built a complete end-to-end AI-powered web application.",
      "Demonstrated practical integration of Machine Learning with full-stack development.",
      "Delivered real-time predictive analytics through an intuitive user interface.",
      "Improved understanding of deploying ML models in production-oriented applications."
    ]
  },

  screenshots: [],

  seo: {
    description:
      "Customer Churn Prediction application built with Flask, Scikit-learn, React, and Vite for real-time AI-powered churn risk analysis."
  }
}
];
