export const SITE = {
  name: "AKAG",
  tagline: "Chartered Accountants · Corporate Advisors",
  founded: "2010",
  address: "402, 4th Floor, Highway Tower-II, Plot No. A-13/3 & 4, Sector 62, Noida 201309",
  phone: "+91-120-2975157",
  linkedin: "https://www.linkedin.com/company/akag-and-associates-akag-advisors/",
};

export const FOUNDERS = [
  {
    name: "Arun Kothari",
    initials: "AK",
    role: "Founder",
    qualifications: "B.Com, F.C.A. (2005)",
    phone: "+91 98105 23669",
    email: "arun.kothari@akagco.com",
    practice: "BPaaS & Strategic Consulting",
    linkedin: "https://www.linkedin.com/in/arun-kothari-55b10415/",
    bio: "21 years of experience with Vedanta Group, Ernst & Young (US GAAP & Capital Markets) and Bank of America (US regulatory reporting). Leads the BPaaS and Strategic Consulting practice.",
    highlights: ["Ernst & Young", "Bank of America", "Vedanta Group"],
    photo: null,
  },
  {
    name: "Amit Goyal",
    initials: "AG",
    role: "Founder",
    qualifications: "B.Com, F.C.A. (2006), DIP-IFRS, DISA",
    phone: "+91 96548 53560",
    email: "amit.goyal@akagco.com",
    practice: "Assurance, Risk & Tax",
    linkedin: "https://www.linkedin.com/in/amitgoyal-akag/",
    bio: "20 years of experience; ex-Singhi & Co. and Global Steel Inc. (Philippines). Leads Assurance, Risk advisory and Tax practice.",
    highlights: ["Singhi & Co.", "Global Steel Inc.", "IFRS Specialist"],
    photo: null,
  },
];

export const DIRECTORS = [
  {
    name: "Director Name",
    initials: "DN",
    role: "Director",
    qualifications: "B.Com, F.C.A.",
    phone: "",
    email: "director1@akagco.com",
    practice: "Practice Area — To Be Updated",
    linkedin: null,
    bio: "Bio and background to be provided by the client. Placeholder text — replace with actual director details, experience and highlights.",
    highlights: ["Experience 1", "Experience 2", "Experience 3"],
    photo: null,
  },
  {
    name: "Director Name",
    initials: "DN",
    role: "Director",
    qualifications: "B.Com, F.C.A.",
    phone: "",
    email: "director2@akagco.com",
    practice: "Practice Area — To Be Updated",
    linkedin: null,
    bio: "Bio and background to be provided by the client. Placeholder text — replace with actual director details, experience and highlights.",
    highlights: ["Experience 1", "Experience 2", "Experience 3"],
    photo: null,
  },
];

// All 4 people combined — for contact form etc.
export const PARTNERS = [...FOUNDERS, ...DIRECTORS];

export const STATS = [
  { value: "15+", label: "Years of Excellence" },
  { value: "50+", label: "Active Clients" },
  { value: "4", label: "Leadership Team" },
  { value: "45+", label: "Team Members" },
];

export const SERVICES = [
  {
    id: "bpaas",
    title: "Business Process as a Service",
    short: "BPaaS",
    icon: "⚙",
    tagline: "End-to-end finance & accounting operations",
    description: "Comprehensive, scalable BPaaS solutions for your finance and accounting function — streamlining operations, reducing cost and improving performance.",
    points: [
      "NetSuite, Business Central, Workday, QuickBooks, Xero and Zoho",
      "End-to-end P2P, Q2C, R&R and Treasury management",
      "Virtual-CFO services and FP&A with scenario modelling",
      "Financial statements aligned to IFRS and US GAAP",
      "Full tax compliance via onshore CPA support",
    ],
  },
  {
    id: "assurance",
    title: "Assurance & International GAAP",
    short: "Assurance",
    icon: "◈",
    tagline: "IFRS / US GAAP / Ind AS reporting",
    description: "A partner-led approach that goes beyond compliance — giving stakeholders confidence in financial reporting through technical excellence.",
    points: [
      "Statutory and special-purpose assurance services",
      "US GAAP / IFRS / Ind AS conversion and reporting",
      "Audit under international GAAP frameworks",
      "Certification services",
    ],
  },
  {
    id: "compliance",
    title: "Compliances",
    short: "Compliances",
    icon: "▣",
    tagline: "ROC / MCA, Labour, Payroll & FEMA",
    description: "End-to-end regulatory and statutory compliance support across corporate, labour, payroll, cost and exchange-control requirements.",
    points: [
      "ROC & MCA support — restructuring and winding-down compliances",
      "Labour-law audits and Payroll structuring",
      "Cost records and Cost audit compliances",
      "FEMA / FDI / ODI / OPI advisory and support",
    ],
  },
  {
    id: "tax",
    title: "Direct & Indirect Tax",
    short: "Taxation",
    icon: "◉",
    tagline: "Corporate, International taxation & GST",
    description: "Full-spectrum taxation support — navigating domestic and international direct tax and the evolving GST regime.",
    points: [
      "Tax diagnostic reviews and impact assessments",
      "DTAA, Transfer Pricing and Expatriate Taxation",
      "GST return filing, audits and Annual Returns",
      "GST diagnostic reviews — HSN/SAC, ITC optimisation",
      "Representation during departmental assessments",
    ],
  },
  {
    id: "strategy",
    title: "Strategy Consulting",
    short: "Strategy",
    icon: "◎",
    tagline: "M&A, Transformation & Data-driven advisory",
    description: "Strategic guidance at every stage of the business lifecycle — from market entry to transformation to exit.",
    points: [
      "Mergers, acquisitions and transaction advisory",
      "Financial and commercial due diligence",
      "ERP implementation strategy and oversight",
      "New product / market entry models",
      "Sales-performance monitoring and leadership scorecard frameworks",
    ],
  },
];

export const PHILOSOPHY = [
  { word: "Ethical", desc: "Always complying with the CA Act and our own moral standards." },
  { word: "Integrity", desc: "A careful, considered approach and delivery on every promise made." },
  { word: "Trust", desc: "The foundation stone of every relationship we build." },
  { word: "Quality", desc: "A collective responsibility — we never stop getting better." },
  { word: "Client Care", desc: "High-standard professional advice tuned to client needs." },
];

export const ENGAGEMENTS = [
  { title: "Finance & Accounting Outsourcing", desc: "Controllership services to a 900+ headcount IT company across New York and India.", tags: ["IT", "Controllership", "US-India"] },
  { title: "Business Transformation", desc: "Accounting and reporting transformation for an IT company across New Jersey and India.", tags: ["IT", "Transformation"] },
  { title: "Cross-border Solar Compliance", desc: "Accounting, reporting & compliance for a Solar group's Swiss and Indian entities, funded by European energy funds.", tags: ["Solar", "Switzerland"] },
  { title: "NASDAQ-listed Treasury", desc: "Finance, treasury and controllership for the India operations of a NASDAQ Copenhagen-listed company.", tags: ["Listed Entity", "Treasury"] },
  { title: "Multi-sector Audit", desc: "Audits across manufacturing and services — balancing machines, yarn, solar vehicles, IT and consulting.", tags: ["Audit", "Manufacturing"] },
  { title: "M&A Due Diligence", desc: "Vendor due diligence (finance, tax, legal), buy- and sell-side, for IT, solar and renewable-energy companies.", tags: ["M&A", "Solar"] },
  { title: "SaaS Strategy", desc: "Sales-performance monitoring, commission model and leadership scorecard framework for a SaaS company.", tags: ["SaaS", "Strategy"] },
  { title: "ERP Rollouts", desc: "MS AX, MS Navision, NetSuite, Business Central and Workday rollouts for IT companies.", tags: ["ERP", "NetSuite"] },
];

export const INDUSTRIES = [
  "IT / ITES / BPO", "Renewable Energy", "Automobiles & Robotics",
  "Banking", "Media & Entertainment", "Real Estate",
  "NGO & Trust", "Manufacturing",
];

export const TESTIMONIALS = [
  { quote: "AKAG's partner-led model means you always deal with the most experienced person in the room. Their US GAAP expertise helped us close our cross-border reporting on time, every quarter.", author: "CFO", company: "NY-headquartered IT Services Firm", industry: "IT / ITES" },
  { quote: "The team navigated our Swiss entity's compliance requirements alongside India operations flawlessly. Their cross-border experience is genuinely rare.", author: "Managing Director", company: "European-funded Solar Group", industry: "Renewable Energy" },
  { quote: "We've worked with Big 4 firms before. AKAG gives us the same technical rigour with far more partner attention and responsiveness.", author: "CEO", company: "PE-backed Mid-market Company", industry: "Private Equity" },
  { quote: "Our GST compliance and ITC optimisation improved significantly after AKAG took over. They identified savings we hadn't seen in three years.", author: "Finance Controller", company: "Manufacturing Conglomerate", industry: "Manufacturing" },
  { quote: "AKAG structured our India market-entry from a GST and compliance standpoint with precision. Their FEMA advice saved us considerable time and cost.", author: "Country Head", company: "Multinational Corporation", industry: "Strategy" },
];

export const BLOG_POSTS = [
  { id: "ifrs-ind-as-2025", title: "IFRS and Ind AS Convergence: What Indian CFOs Need to Know", excerpt: "As India's Ind AS continues its journey toward full IFRS convergence, finance leaders must prepare for substantive reporting changes.", category: "Assurance", author: "Amit Goyal", date: "2025-11-12", readTime: "6 min" },
  { id: "gst-itc-guide", title: "GST ITC Optimisation: A Practical Guide for CFOs", excerpt: "Input Tax Credit remains one of the most misunderstood areas of GST compliance. This guide walks through common ITC leakages.", category: "Taxation", author: "Amit Goyal", date: "2025-10-08", readTime: "8 min" },
  { id: "virtual-cfo-playbook", title: "The Virtual CFO Playbook for High-Growth Startups", excerpt: "PE-backed startups often outgrow their finance infrastructure before they realise it. A structured Virtual CFO engagement bridges that gap.", category: "BPaaS", author: "Arun Kothari", date: "2025-09-20", readTime: "5 min" },
  { id: "transfer-pricing", title: "Transfer Pricing Documentation: Staying Ahead of Tax Scrutiny", excerpt: "With the Income Tax Department intensifying TP audits, robust documentation is no longer optional.", category: "Taxation", author: "Arun Kothari", date: "2025-08-15", readTime: "7 min" },
  { id: "erp-lessons", title: "Five Lessons from 10+ ERP Implementations", excerpt: "Having led ERP rollouts for IT, renewable energy and manufacturing companies, we've identified the patterns that determine success or failure.", category: "BPaaS", author: "Arun Kothari", date: "2025-07-03", readTime: "9 min" },
  { id: "fema-fdi-primer", title: "FEMA, FDI & OPI: A Primer for Cross-border Structures", excerpt: "India's foreign exchange regulatory framework is complex and often misapplied for companies with overseas entities.", category: "Compliances", author: "Amit Goyal", date: "2025-06-18", readTime: "6 min" },
];

export const NEWS_FALLBACK = [
  { title: "SEBI tightens related-party transaction disclosures for listed entities", source: "Economic Times", url: "#" },
  { title: "Budget 2026 likely to revisit corporate tax surcharge structure", source: "Business Standard", url: "#" },
  { title: "MCA mandates additional disclosures in annual return for FY2025-26", source: "Mint", url: "#" },
  { title: "CBDT issues updated transfer pricing safe harbour rules", source: "Financial Express", url: "#" },
  { title: "GST Council clears rate rationalisation on 148 goods", source: "Business Standard", url: "#" },
  { title: "RBI proposes new framework for cross-border mergers and acquisitions", source: "Mint", url: "#" },
  { title: "IBBI revises insolvency resolution process timeline norms", source: "Economic Times", url: "#" },
];

export const OFFICE_CAROUSEL = [
  { id: 1, label: "Our Noida Office", sublabel: "Sector 62, Noida" },
  { id: 2, label: "Partner Meeting Room", sublabel: "Where strategy is born" },
  { id: 3, label: "Research & Advisory Desk", sublabel: "Deep-dive analysis" },
  { id: 4, label: "Client Consultation Suite", sublabel: "Partner-led every time" },
  { id: 5, label: "The AKAG Team", sublabel: "45+ professionals" },
];
