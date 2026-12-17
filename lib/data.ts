export const profile = {
  name: "Antonio Isás Meza",
  shortName: "Antonio Isás",
  role: "Backend Engineer",
  tagline:
    "I build and run event-driven Python services: Kafka pipelines on Kubernetes and AWS, mostly for US health-data and education companies.",
  metaDescription:
    "Python backend engineer building event-driven data pipelines with Kafka, Kubernetes and AWS.",
  siteUrl: "https://antonioim.com",
  about: [
    "I'm a backend engineer with 9 years of Python in production. I'm the primary backend engineer at a US health-data exchange company, where I own a clinical-document pipeline of about 20 microservices connected by Kafka, running on Kubernetes (EKS) with S3 and PostgreSQL. It has processed more than 4.4 million documents since September 2025. I work with HL7, C-CDA and FHIR data under HIPAA requirements.",
    "Through People Thrust I also worked as a contractor for US clients, on legacy modernization (TurboGears, Django), GCP data pipelines and API integrations. In 2026 I completed MIT's Applied AI and Data Science program, and I'm interested in where reliable backend systems and applied AI meet.",
  ],
  email: "antonioisas87@gmail.com",
  github: "https://github.com/AntonioIsas",
  siteSource: "https://github.com/AntonioIsas/antonioisas.github.io",
  linkedin: "https://linkedin.com/in/antonio-isas",
};

export type Role = {
  role: string;
  period: string;
  note?: string;
  bullets: string[];
  stack?: string[];
};

// A job with several roles at one company lists them newest first.
type Job =
  | ({ company: string } & Role)
  | { company: string; period: string; roles: Role[] };

export const experience: Job[] = [
  {
    company: "US health-data exchange company",
    role: "Python Developer, Backend",
    period: "Jan 2024 — Present",
    note: "Remote contract. Alongside my People Thrust role until Nov 2025; full-time since.",
    bullets: [
      "Primary backend engineer for a Kafka pipeline of about 20 microservices that ingests clinical documents (mainly C-CDA/CCD) and links them to patient records. It has processed 4.4M+ documents since Sep 2025, with peak periods of 20,000–100,000 a day.",
      "Designed and built a buffer service that writes HL7 messages received over MLLP to a Kafka topic, so they could be replayed to an unreliable downstream service instead of being lost (about 1.5M messages over 20 months).",
      "Build and maintain the Docker images and AWS EKS deployments; diagnose production incidents with Kubernetes logs and CloudWatch, and ship the fixes.",
      "Shape the pipeline's architecture in design reviews with the CTO, and review all backend pull requests.",
    ],
    stack: ["Python", "Kafka", "Kubernetes (EKS)", "AWS", "PostgreSQL", "Docker", "HL7/MLLP", "C-CDA", "FHIR"],
  },
  {
    company: "People Thrust (software outsourcing)",
    role: "Python Developer",
    period: "Aug 2019 — Nov 2025",
    note: "Contract backend engineer for US clients.",
    bullets: [
      "Large US education company (Jul 2023 – Nov 2025): maintained a legacy TurboGears/Django API and built new endpoints that connect it to newer internal systems.",
      "Data pipeline project (2023): built an ETL pipeline on GCP and BigQuery that ingests CVs and extracts structured candidate data for analysis.",
      "US health-data exchange company (2019 – 2023): built services and Docker images for the Kafka microservices pipeline and handled production support. The company later rehired me directly.",
    ],
    stack: ["Python", "Kafka", "Docker", "Kubernetes", "GCP", "BigQuery", "TurboGears", "Django"],
  },
  {
    company: "PSL Group",
    period: "Dec 2014 — Aug 2019",
    roles: [
      {
        role: "Python Developer",
        period: "Mar 2018 — Aug 2019",
        note: "Promoted from Survey Programmer.",
        bullets: [
          "Built data-collection and transformation pipelines with Requests, Selenium, BeautifulSoup and Pandas, deployed as AWS Lambda functions.",
          "Kept the pipelines reliable as source sites changed.",
        ],
      },
      {
        role: "Survey Programmer",
        period: "Dec 2014 — Mar 2018",
        bullets: [
          "Primary technical contact for clients on live projects.",
          "Customized survey interfaces and logic with JavaScript, jQuery and CSS.",
        ],
      },
    ],
  },
];

export const projects = [
  {
    title: "Traffic Sign Classifier",
    description:
      "Designed, trained, and optimized a deep neural network tailored to accurately identify and classify multi-class traffic signs from image datasets.",
    tech: ["Python", "TensorFlow", "Keras", "Computer Vision"],
    github: "https://github.com/AntonioIsas/CarND-Traffic-Sign-Classifier-Project",
    demo: null,
  },
  {
    title: "Behavioral Cloning System",
    description:
      "Developed and trained an end-to-end deep learning neural network capable of autonomously steering a vehicle around tracks within a simulation environment.",
    tech: ["Python", "Deep Learning", "TensorFlow", "Simulation Platforms"],
    github: "https://github.com/AntonioIsas/CarND-Behavioral-Cloning-P3",
    demo: null,
  },
  {
    title: "Advanced Lane Lines Detector",
    description:
      "Programmed a computer vision pipeline utilizing advanced image processing techniques to dynamically detect, highlight, and map lane line curvature across video streams.",
    tech: ["Python", "OpenCV", "Computer Vision", "Video Processing"],
    github: "https://github.com/AntonioIsas/CarND-Advanced-Lane-Lines",
    demo: null,
  },
];

export const skills = {
  Backend: ["Python (asyncio)", "Flask", "Django", "REST APIs", "Pytest"],
  "Data & Messaging": ["Kafka", "PostgreSQL", "Pandas", "ETL pipelines"],
  "Cloud & Ops": ["AWS (EKS, EC2, S3, ECR, Lambda, CloudWatch)", "GCP", "Docker", "Kubernetes"],
  "Healthcare Data": ["HL7 (MLLP)", "FHIR", "C-CDA/CCD", "HIPAA"],
  "AI/ML": ["TensorFlow/Keras", "Machine learning fundamentals", "Deep learning fundamentals"],
  "Frontend (working knowledge)": ["JavaScript", "HTML/CSS", "React/Next.js"],
  Languages: ["Spanish (native)", "English (professional)"],
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
