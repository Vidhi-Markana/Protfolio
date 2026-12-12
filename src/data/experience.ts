export interface Milestone {
  period: string;
  role: string;
  company: string;
  desc: string;
  points?: string[];
  tags?: string[];
  current?: boolean;
}

// Newest first
export const work: Milestone[] = [
  {
    period: "Present",
    role: "AI/ML Engineer",
    company: "Dual Life Quant, full-time",
    desc: "Building AI and software for real-world use, from healthcare to everyday business tools.",
    points: [
      "Work on predictive genomics projects.",
      "Build speech-to-text transcription with AI-generated summaries of each transcript.",
      "Develop a hospital management system (HMIS), plus task management and appointment systems.",
      "Design databases and build dynamic, modern websites.",
    ],
    tags: ["Predictive genomics", "Speech-to-text", "AI summaries", "HMIS", "Database design"],
    current: true,
  },
  {
    period: "6 months",
    role: "AI/ML Intern",
    company: "Dual Life Quant",
    desc: "Six months of hands-on AI/ML work before joining full-time as an AI/ML Engineer.",
  },
  {
    period: "Internship",
    role: "Software Development Intern",
    company: "Picode Infotech",
    desc: "Turned static company websites into dynamic, database-driven web applications.",
    points: [
      "Converted 5–6 company websites from static HTML, CSS and JavaScript using Django, Flask and Bottle.",
      "Designed and implemented the databases behind website content and application data.",
      "Integrated backend functionality, then debugged, tested and improved it.",
    ],
    tags: ["Django", "Flask", "Bottle", "Database design"],
  },
  {
    period: "2024",
    role: "AI/ML Intern",
    company: "Spark to Idea Company",
    desc: "Gained hands-on professional experience working on dataset compilation, model training, parameter tuning, and AI integration pipelines.",
  },
];

export const education: Milestone[] = [
  {
    period: "2022 – 2026",
    role: "B.Tech in Computer Engineering",
    company: "Pacific School of Engineering",
    desc: "Graduated with a CGPA of 8.01, focusing on software development, data structures, cloud systems, and machine learning.",
  },
  {
    period: "2024",
    role: "SAP Certification & Emerging Tech",
    company: "Code Unnati",
    desc: "Specialized training and certification programs in AI, Machine Learning, Internet of Things (IoT), and Computer Vision.",
  },
  {
    period: "2021 – 2022",
    role: "Higher Secondary Education",
    company: "Bhakti International School",
    desc: "Science stream with focus on Physics and Mathematics. Completed with an overall score of 85%.",
  },
];

/** What the current role covers, shown on the experience page. */
export const focusAreas: { title: string; desc: string }[] = [
  { title: "Predictive genomics", desc: "Applying machine learning to genetic data." },
  { title: "Speech to text", desc: "Turning recorded conversations into written transcripts." },
  { title: "AI summaries", desc: "Condensing long transcripts into the points that matter." },
  { title: "Hospital management", desc: "HMIS software for the daily running of a hospital." },
  { title: "Appointments and tasks", desc: "Systems that keep bookings and team work organised." },
  { title: "Web and databases", desc: "Dynamic websites and the data structures behind them." },
];
