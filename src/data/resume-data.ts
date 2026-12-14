import type { ResumeData } from "@/lib/types";

export const RESUME_DATA: ResumeData = {
  name: "Marek Kellner",
  initials: "MK",
  location: "Prague, Czech Republic",
  locationLink: "https://www.google.com/maps/place/Prague",
  about: "AI Transformation · Associate Director at Novartis · Founder of Inovisia",
  socialDescription:
    "I turn business problems into AI tools that teams actually use: AI transformation at Novartis and company brains through my own AI automation agency.",
  summary:
    "I turn business problems into AI tools that teams actually use. At Novartis I lead process innovation for ERC. I own a portfolio of AI-enabled applications, lead the redesign of core HSE processes and co-lead Claude training for ERC with the Academy team. Through my own AI automation agency, I set companies' AI strategy and build their company brain and the skills that run their key processes. I align with leadership on what matters most, prototype it myself in Claude, get the data right, and stay until teams use it and hit their targets.",
  avatarUrl: "/marek-avatar.jpg",
  personalWebsiteUrl: "https://marek.inovisia.agency",
  contact: {
    email: "marek.kellner@gmail.com",
    tel: "+420 777 749 513",
    social: [
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/marek-kellner/",
        icon: "linkedin",
      },
    ],
  },
  education: [
    {
      school: "Northeastern University",
      degree:
        "Bachelor of Science in Business Administration, Finance & Management Information Systems. D'Amore-McKim School of Business, ranked #19 among U.S. undergraduate business programs (Poets&Quants). Co-op program ranked #1 in the U.S. (U.S. News).",
      start: "2012",
      end: "2017",
    },
  ],
  work: [
    {
      company: "Novartis",
      link: "https://www.novartis.com",
      badges: ["AI Transformation", "Process Redesign", "Databricks", "Change Mgmt."],
      title: "Associate Director, ERC Process Innovation",
      start: "Mar 2025",
      end: null,
      description:
        "Process innovation for ERC: applications, processes, data and AI adoption.",
      highlights: [
        "Own the product roadmap for a portfolio of AI-enabled compliance, audit and reporting applications, with governance, traceability and human oversight built in; lead a team of IT Operations specialists.",
        "Lead the redesign of core HSE processes and the selection of a new platform through an RFP, steered by a cross-functional leadership team: strategy sessions, discovery with subject-matter experts, prioritization, processes and user stories.",
        "Lead the extraction of ERC data into a Databricks data lake: extraction design, table linking, integration patterns and logging, so new AI tools plug into clean data that survives vendor changes.",
        "Co-lead Claude Cowork training for ERC staff with the Academy team: skills ready on day one, training sessions and change management.",
        "Designed and prototyped the Audit AI Assistant for HSE audits (AWS Bedrock, RAG).",
        "Own the HSE Power BI dashboards that site and central leadership use to track targets.",
      ],
    },
    {
      company: "Inovisia Agency",
      link: "https://www.inovisia.agency",
      badges: ["AI Strategy", "Company Brain", "AI Agents", "Claude", "n8n"],
      title: "Founder, AI Automation Agency",
      start: "2019",
      end: null,
      description:
        "AI strategy, company brains and the skills that run clients' key processes.",
      highlights: [
        "Set clients' AI strategy and build their company brain, plus change management and training.",
        "Designed the company-brain method, stored on GitHub or Google Drive: one sourced home for a company's knowledge that learns over time, so AI gives answers people can trust and know-how stays when people leave.",
        "Built a library of 20 ready-made Claude skills for core business processes (strategy, proposals, meeting recaps, reviews), and build custom skills together with each client.",
        "Run the agency on its own stack: ~70% of recurring work is AI-automated, including client sales automation (lead generation, outreach and qualification on n8n and Claude).",
        "Branding, content, web design and social media for Prague hospitality venues.",
      ],
    },
    {
      company: "Novartis",
      link: "https://www.novartis.com",
      badges: ["Operating Models", "C-Level Stakeholders", "Transformation Programs"],
      title: "Senior Management Consultant, Business Transformation",
      start: "Dec 2021",
      end: "Mar 2025",
      description:
        "Internal consulting on transformation programs, operating models and launches.",
      highlights: [
        "Ran discovery and steering committees with 60+ executive stakeholders, including country CEOs and CFOs.",
        "Designed the operating model for a 300+ person Integrated Insights team, then led org design for 500+ associates in the Gene Therapies integration into Novartis.",
        "Delivered two digital applications for Sandoz's Pharmacy EvolutiON program, a stock-out monitor and a pharmacy academy, as value-added services for pharmacies working with Sandoz.",
        "Led a team of 5 on content for a Novartis drug launch, managing external research vendors.",
      ],
    },
    {
      company: "Novartis",
      link: "https://www.novartis.com",
      badges: ["Veeva CRM", "Requirements", "Roadmaps"],
      title: "Management Consultant",
      breakBefore: true,
      start: "Jun 2020",
      end: "Dec 2021",
      description:
        "Internal consulting on technology programs for commercial and medical affairs.",
      highlights: [
        "Led design of the global medical-expert engagement planning module in Veeva CRM, used by medical affairs at global, regional and local levels.",
        "Wrote roadmaps and user stories for sales-performance, sample and key-account management systems under the Next Generation Engagement program.",
        "Worked on a consent-management program for health care professionals.",
      ],
    },
    {
      company: "EY",
      link: "https://www.ey.com",
      badges: ["Data Warehouse", "Master Data", "Enterprise Architecture"],
      title: "Senior IT Consultant, IT Advisory",
      start: "Oct 2019",
      end: "May 2020",
      description: "Data warehouse development, then enterprise architecture.",
      highlights: [
        "Ran 30+ power-user interviews to shape the workflow, then developed a SQL data warehouse for financial reconciliation across a 100+ company holding.",
        "Managed 60+ transactional and master-data tables and built 80+ data-input tables for users.",
        "Designed the integrations for these tables as part of the enterprise architecture, including master-data synchronization in Microsoft MDS.",
      ],
    },
    {
      company: "EY",
      link: "https://www.ey.com",
      badges: ["IT Audit", "Security Risk", "IT Controls"],
      title: "Cyber Security Consultant, IT Advisory",
      start: "Jul 2016",
      end: "Sep 2019",
      description:
        "Cyber security audits and risk assessments for financial services and automotive clients.",
      highlights: [
        "Established and tested IT general controls for banks and insurers across 50+ business applications, including 100+ application controls.",
        "Assessed information security for 10+ automotive manufacturers under the TISAX framework, covering change, access and operations risks.",
      ],
    },
  ],
  coops: [
    {
      company: "PTC",
      link: "https://www.ptc.com",
      badges: ["Co-op", "Process Improvement", "Sales Enablement"],
      title: "Business Analyst",
      start: "Jun 2015",
      end: "Dec 2015",
      description: "",
      highlights: [
        "Built data processes and dashboards for sales initiatives and segment governance.",
        "Ran the Savo sales content system and presented findings to executive management.",
      ],
    },
    {
      company: "State Street",
      link: "https://www.statestreet.com",
      badges: ["Co-op", "IT Risk", "Change Adoption"],
      title: "IMS Project Support",
      start: "Jun 2014",
      end: "Dec 2014",
      description: "",
      highlights: [
        "Ran the global IMS training platform and performance-review surveys for 150+ managers.",
        "Ran re-certification reviews of 15 high-risk 3rd-party apps; led IMS intranet adoption.",
      ],
    },
  ],
  skills: [
    "Claude Code/Cowork",
    "AI agents",
    "Context engineering",
    "GitHub",
    "Databricks",
    "SQL",
    "Data models",
    "Product management",
    "Process mapping",
    "n8n",
    "Power BI",
  ],
  projects: [],
  certifications: [
    "CISA (Certified Information Systems Auditor)",
    "ISO/IEC 27000",
    "Lean Six Sigma Green Belt",
    "SAFe Practitioner",
    "BPMN Foundation",
    "Design Thinking by Google",
  ],
  languages: [
    {
      level: "Native",
      items: ["English", "Slovak"],
    },
    {
      level: "Proficient",
      items: ["Czech"],
    },
    {
      level: "Conversational",
      items: ["French", "Russian"],
    },
  ],
} as const;
