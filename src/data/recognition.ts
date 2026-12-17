export type RecognitionType = "certificate";
export type RecognitionGroup = "AI & Data" | "Backend & Cloud" | "Security & IT";

export type RecognitionItem = {
  id: string;
  title: string;
  shortTitle: string;
  achievement: string;
  category: string;
  group: RecognitionGroup;
  institution: string;
  institutionShort: string;
  event: string;
  date: string;
  type: RecognitionType;
  image: string;
  credentialUrl: string | null;
};

export const recognitionItems: RecognitionItem[] = [
  {
    id: "certificate-01",
    title: "Java Business Application Training",
    shortTitle: "IIT BOMBAY JAVA",
    achievement: "Score: 95.00%",
    category: "Java & Backend",
    group: "Backend & Cloud",
    institution: "EduPyramids, SINE, IIT Bombay (Spoken Tutorial)",
    institutionShort: "IIT Bombay · EduPyramids",
    event: "Remote online examination invigilated at Yenepoya Institute of Technology",
    date: "12 June 2026",
    type: "certificate",
    image: "/certificates/iitb-java.png",
    credentialUrl: null,
  },
  {
    id: "certificate-02",
    title: "Python for Data Science",
    shortTitle: "IBM DATA SCIENCE",
    achievement: "Credly Verified Badge",
    category: "Python & Data Science",
    group: "AI & Data",
    institution: "IBM Skills Network",
    institutionShort: "IBM Skills Network",
    event: "Foundational Data Science & Python Programming Credential",
    date: "17 July 2026",
    type: "certificate",
    image: "/certificates/ibm-python.png",
    credentialUrl: "https://www.credly.com/badges/be15a04b-c2a8-4f07-8048-c334dbd53cad",
  },
  {
    id: "certificate-03",
    title: "Fundamentals of Machine Learning & AI",
    shortTitle: "AWS ML & AI",
    achievement: "Completion Certificate",
    category: "Cloud & Applied AI",
    group: "AI & Data",
    institution: "AWS Training & Certification",
    institutionShort: "AWS Training & Certification",
    event: "Machine Learning and Artificial Intelligence Foundations Program",
    date: "02 July 2026",
    type: "certificate",
    image: "/certificates/aws-ml-ai.png",
    credentialUrl: null,
  },
  {
    id: "certificate-04",
    title: "GenAI Powered Data Analytics Job Simulation",
    shortTitle: "TATA GENAI ANALYTICS",
    achievement: "Certificate of Completion",
    category: "GenAI & Risk Analytics",
    group: "AI & Data",
    institution: "Tata Group · Forage",
    institutionShort: "Tata · Forage",
    event: "EDA, delinquency prediction with AI, and AI-driven collections strategy simulation",
    date: "31 July 2026",
    type: "certificate",
    image: "/certificates/tata-genai.png",
    credentialUrl: null,
  },
  {
    id: "certificate-05",
    title: "Cyber Job Simulation",
    shortTitle: "DELOITTE CYBER",
    achievement: "Certificate of Completion",
    category: "Cybersecurity",
    group: "Security & IT",
    institution: "Deloitte · Forage",
    institutionShort: "Deloitte · Forage",
    event: "Practical cybersecurity tasks and enterprise security simulation",
    date: "31 July 2026",
    type: "certificate",
    image: "/certificates/deloitte-cyber.png",
    credentialUrl: null,
  },
  {
    id: "certificate-06",
    title: "Blockchain Full Stack Developer",
    shortTitle: "NASSCOM BLOCKCHAIN",
    achievement: "Certificate of Participation",
    category: "Full-Stack & Web3",
    group: "Backend & Cloud",
    institution: "NASSCOM (IT-ITeS SSC) & Skill India Digital Hub",
    institutionShort: "NASSCOM · Skill India",
    event: "Online skilling program offered through Skill India Digital Hub (NSDC)",
    date: "11 August 2026",
    type: "certificate",
    image: "/certificates/nasscom-blockchain.png",
    credentialUrl: null,
  },
  {
    id: "certificate-07",
    title: "Introduction to Generative AI",
    shortTitle: "GOOGLE CLOUD GENAI",
    achievement: "Declaration of Completion",
    category: "Generative AI",
    group: "Backend & Cloud",
    institution: "Google Cloud & Simplilearn SkillUP",
    institutionShort: "Google Cloud · Simplilearn",
    event: "Completed Google Cloud Generative AI training track (Code: 10531895)",
    date: "29 July 2026",
    type: "certificate",
    image: "/certificates/google-genai.png",
    credentialUrl: null,
  },
  {
    id: "certificate-08",
    title: "Certificate Course in Active Basic IT",
    shortTitle: "NIIT ACTIVE IT",
    achievement: "Grade: Very Good (98 Hrs)",
    category: "IT Foundations",
    group: "Security & IT",
    institution: "NIIT Foundation Accreditation Program",
    institutionShort: "NIIT Foundation",
    event: "98-hour accredited IT fundamentals program",
    date: "29 July 2024",
    type: "certificate",
    image: "/certificates/niit-basic-it.png",
    credentialUrl: null,
  },
];
