export interface StackItem {
  name: string;
  icon: string;
  color?: string;
}

export interface ProjectItem {
  _id: string;
  title: string;
  slug: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  liveLink?: string | null;
  githubLink?: string | null;
  thumbnail: string;
  content: {
    features: string[];
  };
  stacks: StackItem[];
}

export interface EducationItem {
  _id: string;
  title: string;
  institution: string;
  boardOrUniversity: string;
  date: string;
  scoreLabel: string;
  scoreValue: string;
  highlights: string[];
  skills: string[];
}

export interface GuestbookEntry {
  id: string;
  author: string;
  message: string;
  date: string;
  avatar?: string;
  gradient?: string;
}

export const RESUME_URL =
  "https://drive.google.com/file/d/10YnIrw-uRWIGhJqbzL8BE23nI0qmuhqN/view?usp=drive_link";

export const EMAIL = "nagendersingh954@gmail.com";

export const SOCIALS = [
  { name: "GitHub", icon: "FiGithub", url: "https://github.com/nagendersingh954" },
  { name: "LinkedIn", icon: "FiLinkedin", url: "https://www.linkedin.com/in/nagender-singh-3a4b89221/" },
  { name: "Instagram", icon: "IoLogoInstagram", url: "https://www.instagram.com/nagender.s_/" },
] as const;

export const FOOTER_LINKS: Record<string, { label: string; url: string }[]> = {
  General: [
    { label: "Home", url: "/" },
    { label: "About", url: "/about" },
    { label: "Work", url: "/work" },
    { label: "Hire Me", url: "/hireme" },
  ],
  Specifics: [
    { label: "Guest Book", url: "/guestbook" },
    { label: "Bucket List", url: "/bucketlist" },
    { label: "Uses", url: "/uses" },
    { label: "Attribution", url: "/attribution" },
  ],
  More: [
    { label: "Contact", url: "/contact" },
    { label: "Links", url: "/links" },
  ],
};

export const ABOUT_INFO = {
  label: "MORE ABOUT ME",
  heading: "I'm Nagendra, a",
  highlight: "Innovative Creator",
  paragraphs: [
    "I'm Nagender Singh, a passionate full-stack developer and AI/ML enthusiast who loves turning ideas into interactive web experiences and intelligent applications. From designing responsive frontends to training computer vision models, I thrive on creating solutions that just work.",
    "When I'm not coding, I enjoy exploring new technologies, experimenting with deep learning & computer vision projects, and challenging myself to grow every day. Curiosity and learning are what keep me moving forward.",
    "I believe in making the most of every day and building things that leave a positive impact!",
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    _id: "27ce4290-bf82-468b-a710-4bb15d45dfba",
    title: "CodeArena - Developer Contest Platform",
    slug: "codearena-developer-contest-platform",
    description:
      "A full-stack competitive programming platform designed for developers to participate in coding contests, solve algorithmic challenges, and compete with others. Built with React, Node.js, and PostgreSQL, featuring secure authentication, role-based access, and automated code execution powered by Judge0.",
    ctaText: "Live Demo",
    ctaLink: "",
    liveLink: "https://code-arena-sigma-nine.vercel.app/",
    githubLink: "https://github.com/NagenderSingh954/DevArena",
    thumbnail: "/images/project-instareplica.png",
    content: {
      features: [
        "Developed a competitive programming platform with coding challenges, contests, and structured problem-solving experiences for developers.",
        "Integrated Judge0 API for executing and evaluating code submissions across supported programming languages.",
        "Implemented role-based access and subscription tiers including Free, Premium, and Elite to support different levels of platform access.",
        "Built a scalable backend using Node.js, Express.js, Prisma ORM, and PostgreSQL with Neon for database management.",
        "Deployed the frontend on Vercel and backend on Render, with Judge0 hosted on AWS EC2 for code execution.",
      ],
    },
    stacks: [
      { color: "#00F7FF", icon: "FaReact", name: "React.js" },
      { color: "#658C58", icon: "FaNodeJs", name: "Node.js" },
      { color: "#ffffff", icon: "SiExpress", name: "Express.js" },
      { color: "#336791", icon: "SiPostgresql", name: "PostgreSQL" },
      { color: "#ffffff", icon: "SiPrisma", name: "Prisma ORM" },
      { color: "#00F7FF", icon: "SiJudge0", name: "Judge0" },
      { color: "#ffffff", icon: "SiVercel", name: "Vercel" },
      { color: "#46E3B7", icon: "SiRender", name: "Render" },
    ],
  },
{
  _id: "1cd057a8-b9b8-4a92-93ab-3e47977817a0",
  title: "DevMeet - Collaborative Coding Platform",
  slug: "devmeet-collaborative-coding-platform",
  description:
    "A real-time collaborative development platform built with React, Node.js, and Socket.IO — enabling developers to code together through shared code editing, live chat, integrated terminal, live previews, and peer-to-peer video/audio communication.",
  ctaText: "Live Demo",
  ctaLink: "",
  liveLink: "",
  githubLink: "https://github.com/NagenderSingh954/DevMeet",
  thumbnail: "/images/DevMeet.png",
  content: {
    features: [
      "Built real-time collaborative coding rooms with shared code editing and synchronized workspace updates using Socket.IO.",
      "Integrated peer-to-peer video and audio communication using WebRTC and SimplePeer, enabling seamless interaction between participants.",
      "Developed an integrated workspace featuring real-time chat, shared notes, terminal access, and live HTML previews.",
      "Implemented room-based collaboration with participant management, allowing multiple developers to join and work together.",
      "Designed a responsive, developer-focused interface with resizable panels for an efficient collaborative coding experience.",
    ],
  },
  stacks: [
    { color: "#00F7FF", icon: "FaReact", name: "React.js" },
    { color: "#3178c6", icon: "SiTypescript", name: "TypeScript" },
    { color: "#68A063", icon: "FaNodeJs", name: "Node.js" },
    { color: "#ffffff", icon: "SiSocketdotio", name: "Socket.IO" },
    { color: "#00D8FF", icon: "SiWebrtc", name: "WebRTC" },
    { color: "#ffffff", icon: "SiMonaco", name: "Monaco Editor" },
  ],
},

{
  _id: "8f72c1a9-4e63-4b85-a921-7d3f6c0e52ab",
  title: "EduPlus - AI-Powered Education Platform",
  slug: "eduplus-ai-powered-education-platform",
  description:
    "An AI-powered education management platform built with React.js, Node.js, Express.js, and MongoDB — enabling students to track attendance, submit assignments, monitor academic performance, and receive AI-powered study guidance, while teachers can manage attendance, assignments, and student progress through a centralized dashboard.",
  ctaText: "Live Demo",
  ctaLink: "",
  liveLink: "",
  githubLink: "https://github.com/NagenderSingh954/EduPlus",
  thumbnail: "/images/EduPlus.png",
  content: {
    features: [
      "Developed dedicated student and teacher dashboards with role-based authentication using JWT.",
      "Implemented attendance management, allowing teachers to mark attendance and students to monitor their attendance records.",
      "Built an assignment management system where teachers can manage assignments and students can upload their submissions.",
      "Integrated Gemini API and OpenAI API to provide AI-powered study assistance and personalized academic guidance.",
      "Created student performance tracking features to help teachers monitor academic progress and identify learning gaps.",
      "Integrated Twilio WhatsApp messaging to enable direct communication between students and teachers.",
      "Designed a responsive and user-friendly interface using React.js and Tailwind CSS for seamless access across devices."
    ],
  },
  stacks: [
    { color: "#61DAFB", icon: "FaReact", name: "React.js" },
    { color: "#38BDF8", icon: "SiTailwindcss", name: "Tailwind CSS" },
    { color: "#68A063", icon: "FaNodeJs", name: "Node.js" },
    { color: "#ffffff", icon: "SiExpress", name: "Express.js" },
    { color: "#47A248", icon: "SiMongodb", name: "MongoDB" },
    { color: "#F7DF1E", icon: "SiJsonwebtokens", name: "JWT" },
    { color: "#4285F4", icon: "SiGoogle", name: "Gemini API" },
    { color: "#10A37F", icon: "SiOpenai", name: "OpenAI API" },
    { color: "#F22F46", icon: "SiTwilio", name: "Twilio" },
  ],
}


];

export const EDUCATION: EducationItem[] = [
  {
    _id: "edu-bsc-it",
    title: "3rd Year BSc — Information Technology",
    institution: "KD College",
    boardOrUniversity: "Mumbai University",
    date: "2024 – 2027",
    scoreLabel: "GPA",
    scoreValue: "9.6",
    highlights: [
      "Maintaining a 9.6 GPA across core Information Technology, programming, and software engineering coursework.",
      "Focusing on Data Structures & Algorithms, Database Management Systems (MySQL & MongoDB), Operating Systems, and Full-Stack Web Development.",
      "Building practical AI, Machine Learning, and Computer Vision projects using Python, TensorFlow, PyTorch, Scikit-learn, OpenCV, YOLO, and Streamlit.",
      "Actively developing scalable web applications with React, Node.js, and modern Git workflows.",
    ],
    skills: [
      "Python",
      "C",
      "C++",
      "Java",
      "React",
      "TensorFlow",
      "PyTorch",
      "Scikit-learn",
      "OpenCV",
      "YOLO",
      "Streamlit",
      "MySQL",
      "MongoDB",
      "Git",
    ],
  },
  {
    _id: "edu-12th-hsc",
    title: "12th Board (HSC)",
    institution: "R.K Talreja College",
    boardOrUniversity: "Maharashtra Board",
    date: "2024",
    scoreLabel: "Percentage",
    scoreValue: "86%",
    highlights: [
      "Scored 86% in the Maharashtra State Board Higher Secondary Certificate (HSC) examinations.",
      "Built a strong foundation in Mathematics, Organization of Commerec, Information Technology.",
     
    ],
    skills: ["Mathematics", "Organization of Commerec", "Information Technology"],
  },
  {
    _id: "edu-10th-ssc",
    title: "10th Board (SSC)",
    institution: "K.S.P Jai Hind High School",
    boardOrUniversity: "Maharashtra Board",
    date: "2022",
    scoreLabel: "Percentage",
    scoreValue: "81%",
    highlights: [
      "Achieved 81% in the Maharashtra State Board Secondary School Certificate (SSC) examinations.",
      "Secored 2nd Rank in whole School",
      "Demonstrated strong academic consistency across Mathematics, Science, and foundational computing.",
    ],
    skills: ["Mathematics", "Science", "Foundational Computing", "Political Science"],
  },
];

export const GUESTBOOK_ENTRIES: GuestbookEntry[] = [
  {
    id: "1",
    author: "Cotredes",
    message: ":)",
    date: "Sep 28, 2026",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    id: "2",
    author: "Divyansh Soni ji",
    message: "Keep going brother",
    date: "Jul 2, 2026",
    gradient: "from-sky-500 to-cyan-400",
  },
  {
    id: "3",
    author: "Raj Kumar",
    message: "Good work!!",
    date: "Jul 2, 2026",
    gradient: "from-emerald-500 to-teal-400",
  },
  {
    id: "4",
    author: "Rohan Chaudhary",
    message: "Niiiicee. Keep it Up !✨✨✨\nKeep Moving You are making tremendous progress.\nLet's Gooo...🏎️🏎️🚀🚀",
    date: "Jun 20, 2026",
    gradient: "from-amber-400 to-orange-500",
  },
  {
    id: "5",
    author: "Vaishali Choudhary",
    message: "I really admire your work ethic.",
    date: "Jun 16, 2026",
    gradient: "from-rose-500 to-indigo-500",
  },
  {
    id: "6",
    author: "Aarav Sharma",
    message: "Great work, bhai! The portfolio looks awesome and truly reflects your skills. Keep growing! 👏🚀",
    date: "Jun 14, 2026",
    gradient: "from-violet-500 to-blue-500",
  },
];
