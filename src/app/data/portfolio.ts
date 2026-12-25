/**
 * All of the site's content lives here, so updating the portfolio
 * (new skill, new project, new course) never means touching the layout code.
 */
import type { StaticImageData } from "next/image";

import { frames, type Frame } from "./frames";
import {
  Github,
  Languages,
  Linkedin,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";

import biopythonLogo from "../assets/skills/biopython.svg";
import ciscoLogo from "../assets/skills/cisco.svg";
import figmaLogo from "../assets/skills/figma.svg";
import html5Logo from "../assets/skills/html5.svg";
import javaLogo from "../assets/skills/java.svg";
import matplotlibLogo from "../assets/skills/matplotlib.svg";
import mysqlLogo from "../assets/skills/mysql.svg";
import opencvLogo from "../assets/skills/opencv.svg";
import phpLogo from "../assets/skills/php.svg";
import pythonLogo from "../assets/skills/python.svg";
import rstudioLogo from "../assets/skills/rstudio.svg";
import sklearnLogo from "../assets/skills/scikit-learn.svg";
import tailwindLogo from "../assets/skills/tailwindcss.svg";

/* ------------------------------------------------------------------ */
/*  Profile                                                            */
/* ------------------------------------------------------------------ */
export const profile = {
  name: "Jonathan Hopi Pranata",
  role: "Computer Science Student",
  program: "Master Track Program",
  school: "BINUS University",
  summary:
    "I design interfaces and train machine learning models. Currently in my 7th semester of Computer Science at BINUS University.",
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "paper", label: "Paper" },
  { id: "contact", label: "Contact" },
] as const;

export const socials: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "GitHub", href: "https://github.com/Jehopss", icon: Github },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jonathan-hopi-pranata/",
    icon: Linkedin,
  },
];

export const contacts = [
  {
    label: "School email",
    value: "jonathan.pranata@binus.ac.id",
    href: "mailto:jonathan.pranata@binus.ac.id",
    copy: "jonathan.pranata@binus.ac.id",
  },
  {
    label: "Personal email",
    value: "jonathanhopee@gmail.com",
    href: "mailto:jonathanhopee@gmail.com",
    copy: "jonathanhopee@gmail.com",
  },
  {
    label: "Phone",
    value: "+62 819-7773-7879",
    href: "tel:+6281977737879",
    copy: "+6281977737879",
  },
];

/* Hero greeting, picked by the visitor's local time. It rolls through the list once and stops on the last one. */
export const greetings = {
  morning: [
    "Good Morning!",
    "早安 (Zǎo'ān)!",
    "おはよう (Ohayou)!",
    "Bonjour!",
    "Guten Morgen!",
    "Goedemorgen!",
    "¡Buenos días!",
    "Selamat pagi!",
  ],
  afternoon: [
    "Good Afternoon!",
    "下午好 (Xiàwǔ hǎo)!",
    "こんにちは (Konnichiwa)!",
    "Bon Après-midi!",
    "Guten Tag!",
    "Goedemiddag!",
    "¡Buenas tardes!",
    "Selamat siang!",
  ],
  evening: [
    "Good Evening!",
    "晚上好 (Wǎnshàng hǎo)!",
    "こんばんは (Konbanwa)!",
    "Bonsoir!",
    "Guten Abend!",
    "Goedenavond!",
    "¡Buenas noches!",
    "Selamat sore!",
  ],
  night: [
    // Hellos, not goodbyes: "Good night" and its translations are for leaving.
    "Good Evening!",
    "晚上好 (Wǎnshàng hǎo)!",
    "こんばんは (Konbanwa)!",
    "Bonsoir!",
    "Guten Abend!",
    "Goedenavond!",
    "¡Buenas noches!",
    "Selamat malam!",
  ],
};

/* ------------------------------------------------------------------ */
/*  Education                                                          */
/* ------------------------------------------------------------------ */
export const education = {
  school: "BINUS University",
  degree: "Computer Science (Master Track Program)",
  period: "Since 2023",
  status: "7th semester",
  courses: [
    "Data Structures",
    "Human Computer Interaction",
    "Database Technology",
    "Artificial Intelligence",
    "Computer Networks",
    "Computational Physics",
    "Object Oriented Programming",
    "Data Mining",
    "Software Engineering",
    "Introduction to Cloud Infrastructure",
    "Machine Learning",
    "Computer Vision",
    "Natural Language Processing",
    "Risk Management & Audit",
    "Intelligent Internet of Things",
  ],
};

/* ------------------------------------------------------------------ */
/*  Skills                                                             */
/* ------------------------------------------------------------------ */
export interface Skill {
  name: string;
  /** One-line description of what the tool is, shown under its name. */
  kind: string;
  /** Official logo (SVG from Devicon / Simple Icons / the project itself). */
  logo?: StaticImageData;
  /** Fallback line icon for tools without a usable official logo. */
  icon?: LucideIcon;
  /** Landscape logos (wordmarks) get a wider box so they don't look tiny. */
  wide?: boolean;
}

const tools = [
  // Languages
  { name: "Python", kind: "Programming language", logo: pythonLogo },
  { name: "Java", kind: "Programming language", logo: javaLogo },
  { name: "PHP", kind: "Server-side language", logo: phpLogo, wide: true },
  { name: "HTML5", kind: "Markup language", logo: html5Logo },

  // Libraries & frameworks
  { name: "Matplotlib", kind: "Data visualization", logo: matplotlibLogo },
  { name: "scikit-learn", kind: "Machine learning", logo: sklearnLogo, wide: true },
  { name: "NLTK", kind: "Natural language processing", icon: Languages },
  { name: "OpenCV", kind: "Computer vision (cv2)", logo: opencvLogo },
  { name: "Biopython", kind: "Bioinformatics", logo: biopythonLogo },
  { name: "Tailwind CSS", kind: "CSS framework", logo: tailwindLogo },

  // Tools & platforms
  { name: "MySQL", kind: "Relational database", logo: mysqlLogo },
  { name: "RStudio", kind: "IDE for R", logo: rstudioLogo },
  { name: "RapidMiner", kind: "Data science platform", icon: Workflow },
  { name: "Figma", kind: "Interface design", logo: figmaLogo },
  { name: "Cisco Packet Tracer", kind: "Network simulation", logo: ciscoLogo, wide: true },
  { name: "Python Power Electronics", kind: "Circuit simulation", icon: Zap },
] as const satisfies readonly Skill[];

export const skills: readonly Skill[] = tools;

/** Areas of expertise, each with the tools used for it (names from the list above). */
export const expertise: { name: string; tools: (typeof tools)[number]["name"][] }[] = [
  { name: "UI/UX Design", tools: ["Figma"] },
  { name: "Machine Learning", tools: ["Python", "scikit-learn"] },
  { name: "Computer Vision", tools: ["Python", "OpenCV"] },
  { name: "Natural Language Processing", tools: ["Python", "NLTK"] },
  { name: "Data Analysis", tools: ["Python", "Matplotlib", "RStudio"] },
  { name: "Data Mining", tools: ["RapidMiner"] },
  { name: "Web Programming", tools: ["HTML5", "Tailwind CSS", "PHP"] },
  { name: "Database", tools: ["MySQL"] },
  { name: "Computer Networks", tools: ["Cisco Packet Tracer"] },
  { name: "Risk Management & Audit", tools: [] },
  { name: "Intelligent Internet of Things", tools: [] },
];

/* ------------------------------------------------------------------ */
/*  Projects                                                           */
/* ------------------------------------------------------------------ */
export const projectAreas = ["UI/UX", "Machine Learning"] as const;
export type ProjectArea = (typeof projectAreas)[number];

export interface Project {
  title: string;
  description: string;
  year: string;
  /** What kind of work it was; drives the project filter. */
  areas: ProjectArea[];
  /** How the title moves while its row has the focus (see "Project titles" in globals.css). */
  act: "breathe" | "build" | "grow" | "strike" | "weigh";
  /** Pictures from the project itself, shown as thumbnails that open in a gallery. */
  gallery?: Frame[];
  repo: string;
  figma?: string;
}

export const projects: Project[] = [
  {
    title: "Serenity",
    description: "A platform for psychological consultation.",
    year: "2024",
    areas: ["UI/UX"],
    act: "breathe",
    repo: "https://github.com/dheovanwa/Serenity",
    figma:
      "https://www.figma.com/design/0eXmjIK9EGxeDn5FmNOpOR/Serenity?node-id=832-395&t=UZhErHm7G5jZljYc-1",
  },
  {
    title: "DeepPlan",
    description:
      "An application that uses a machine learning model to predict construction project estimates.",
    year: "2025",
    areas: ["Machine Learning", "UI/UX"],
    act: "build",
    repo: "https://github.com/KepinTheNoob/DeepPlan",
    figma:
      "https://www.figma.com/design/fqqgGGwBSjzptf3UUZCbiI/DeepPlan?node-id=0-1&t=NfPyGB3j8O50SEY6-1",
  },
  {
    title: "Finwise",
    description: "A personal finance management application that helps you manage your money.",
    year: "2025",
    areas: ["UI/UX"],
    act: "grow",
    repo: "https://github.com/KepinTheNoob/Finwise",
    figma:
      "https://www.figma.com/design/Wd2WWWV3JmNr2bRtlchsj2/Finwise?node-id=0-1&t=vxIEvOYqt8LG0HZf-1",
  },
  {
    title: "NoFake",
    description:
      "A machine learning model that determines whether a news article is fake or factual.",
    year: "2025",
    areas: ["Machine Learning", "UI/UX"],
    act: "strike",
    gallery: [frames.nfLogo],
    repo: "https://github.com/XQVWMM/NoFake",
    figma:
      "https://www.figma.com/design/cc5QuRPuLykKp3jindjRlE/NoFake?node-id=35-277&t=oliso9qhFY7kycGQ-1",
  },
  {
    title: "Supreme Court Judgement Classification",
    description:
      "A machine learning model that classifies whether a person is guilty based on the facts of the case.",
    year: "2025",
    areas: ["Machine Learning"],
    act: "weigh",
    gallery: [
      frames.scBalance,
      frames.scWords,
      frames.scCloud,
      frames.scLengths,
      frames.scBoxplot,
      frames.scIssues,
      frames.scVarianceTotal,
    ],
    repo: "https://github.com/dheovanwa/Supreme-court-judgement-classification",
  },
];

/* ------------------------------------------------------------------ */
/*  Paper: the facts as registered under                               */
/*  https://doi.org/10.1109/icitcom66635.2025.11265036                 */
/* ------------------------------------------------------------------ */
export const paper = {
  title: "Crop Yield Prediction on Worldwide Data Using Tabnet Regressor",
  summary:
    "We trained TabNet, a deep learning model for tabular data, to predict crop yields from farming records across several countries, then tuned it with Optuna. The tuned model reached an R² of 95.8%.",
  /** In the order IEEE lists them. */
  authors: [
    "Dheovan Winata Alvian",
    "Jefferson Darren Cendres",
    "Jonathan Hopi Pranata",
    "Muhamad Fajar",
    "Puti Andam Suri",
  ],
  conference: "2025 International Conference on Information Technology and Computing (ICITCOM)",
  where: "Yogyakarta, Indonesia, 6 and 7 August 2025",
  url: "https://ieeexplore.ieee.org/document/11265036/",
};
