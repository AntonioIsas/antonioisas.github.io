export const profile = {
  name: "Antonio Isás Meza",
  shortName: "Antonio Isás",
  role: "Backend Engineer",
  tagline:
    "I build and run event-driven Python services: Kafka pipelines on Kubernetes and AWS, mostly for US health-data and education companies.",
  metaDescription:
    "Python backend engineer building event-driven data pipelines with Kafka, Kubernetes and AWS. Based in Querétaro, Mexico; open to remote roles.",
  siteUrl: "https://antonioim.com",
  about: [
    "I'm a backend engineer with 9 years of Python in production. I'm the primary backend engineer at a US health-data exchange company, where I own a clinical-document pipeline of about 20 microservices connected by Kafka, running on Kubernetes (EKS) with S3 and PostgreSQL. It has processed more than 4.4 million documents since September 2025. I work with HL7, C-CDA and FHIR data under HIPAA requirements.",
    "Through People Thrust I also worked as a contractor for US clients, on legacy modernization (TurboGears, Django), GCP data pipelines and API integrations. In 2026 I completed MIT's Applied AI and Data Science program, and I'm interested in where reliable backend systems and applied AI meet.",
  ],
  email: "antonioisas87@gmail.com",
  github: "https://github.com/AntonioIsas",
  linkedin: "https://linkedin.com/in/antonio-isas",
};

export const experience = [
  {
    company: "PEOPLE THRUST",
    role: "Python Developer",
    period: "Aug 2019 — Nov 2025",
    description:
      "Managed full-stack development and support for USA-based clients. Architected high-performance Python microservices utilizing Kafka queues for real-time processing, and engineered scalable containerized solutions using Docker and Kubernetes (kubectl) across AWS and GCP. Built automated GCP ETL pipelines and modernized aging legacy codebases combining TurboGears and Django.",
  },
  {
    company: "PSL GROUP",
    role: "Python Developer",
    period: "Mar 2018 — Aug 2019",
    description:
      "Developed robust Python web scraping and automated data harvesting systems using Requests, Selenium, and BeautifulSoup. Implemented sophisticated anti-bot avoidance techniques (proxy rotation, header spoofing) to securely scrape gated sources. Engineered data transformation pipelines using Pandas and deployed serverless architectures via AWS Lambda.",
  },
  {
    company: "PSL GROUP",
    role: "Survey Programmer",
    period: "Dec 2014 — Mar 2018",
    description:
      "Spearheaded the deployment and management of offshore survey projects with 100% platform uptime using Confirmit. Custom-programmed frontend survey experiences with jQuery and JavaScript, reverse-engineered legacy survey logic to eliminate runtime errors, and built automated internal tools to improve team operational efficiency.",
  },
  {
    company: "Tata Consultancy Services",
    role: "NOC Technician",
    period: "Sep 2014 — Dec 2014",
    description:
      "Managed enterprise network operations for a major US retailer with 8,000+ locations across the US and Puerto Rico. Diagnosed and resolved Level 1/2 networking incidents, configured routers and switches via SSH/Telnet, monitored infrastructure using EMC Smarts, and coordinated circuit restorations and hardware replacements through the Remedy ticketing platform."
  }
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
  Languages: ["Python", "JavaScript", "SQL", "HTML", "CSS"],
  Frontend: ["React", "Next.js", "Tailwind CSS", "HTML/CSS", "jQuery"],
  Backend: ["Flask", "Django", "TurboGears", "Node.js", "Express", "REST APIs", "GraphQL"],
  Tools: ["Git", "PostgreSQL", "Linux", "Pytest", "Jira", "Redmine", "Swagger"],
  "Cloud & DevOps": ["AWS/GCP", "Kubernetes", "Docker", "kubectl"],
  "Data & AI": ["Kafka", "Pandas", "TensorFlow", "Keras", "OpenCV", "Deep Learning", "Generative AI"],
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
