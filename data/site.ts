import logoImage from "@/assets/images/da-logo.png";
import shareImage from "@/assets/images/da-logo-share.png";

// The logo is imported so the build serves it from /_next/static/media; a file in
// public/ added after the first deploy was not served by the live host.
export const siteConfig = {
  name: "DA Software Systems",
  description: "Business automation, software development, and technology consulting from DA Software Systems in Pune.",
  url: "https://dasoftwaresystems.com",
  location: "Pune, India",
  tagline: "Engineering Intelligent Solutions",
  founded: "2021-09-16",
  logo: { src: logoImage.src, alt: "DA Software Systems", width: logoImage.width, height: logoImage.height },
  // On white, for link previews and search engines: some of them show a transparent picture on black.
  shareLogo: { src: shareImage.src, alt: "DA Software Systems", width: shareImage.width, height: shareImage.height },
  contact: { email: "dasoftwaresystems@gmail.com", phone: "+91 95294 18046", phoneHref: "tel:+919529418046", address: "304, Ganesh Nagar, Wadgaonsheri, Viman Nagar, Pune 411014" },
  // Section links are root-relative so they also work from pages other than the home page.
  navigation: [{ label: "About", href: "/#about" }, { label: "What We Do", href: "/#features" }, { label: "Products", href: "/products" }, { label: "Process", href: "/#process" }, { label: "Contact", href: "/#contact" }],
  primaryCta: { label: "Start a conversation", href: "/#contact" },
  footerLinks: [{ label: "Privacy policy", href: "/privacy-policy" }, { label: "Account deletion", href: "/account-deletion" }],
} as const;

export const homeContent = {
  hero: {
    eyebrow: "Pune, India · Est. 2021",
    title: "Engineering software that moves your business forward.",
    description: "DA Software Systems designs, builds, and scales enterprise software, AI applications, and automation platforms for organisations that refuse to stand still.",
    primaryCta: { label: "Start Your Project", href: "#contact" },
    secondaryCta: { label: "Explore Services", href: "#features" },
    stats: { projectsDelivered: "20+", technologies: "15+", clientSatisfaction: "95%" },
  },
  about: {
    eyebrow: "About Us",
    title: "Engineering trust, one system at a time.",
    story: [
      "DA Software Systems was founded in Pune in 2021 with a simple conviction: software should make businesses faster, not slower. What began as a small team solving automation problems for local manufacturers and healthcare providers has grown into a full-stack engineering partner.",
      "Today we build enterprise software, AI-powered applications, and cloud infrastructure for organisations across healthcare, transportation, agro-chemical, and beyond — always grounded in the same discipline: understand the business first, then engineer the solution.",
    ],
    // First names only, by request: no surnames, photos or personal links on the public site.
    leadership: {
      title: "Leadership",
      people: [
        {
          name: "Amit",
          role: "Co-Founder",
          bio: "Amit leads technical architecture, product engineering, and backend operations at DA Software Systems. Focused on building reliable, scalable solutions, Amit ensures every project is engineered to high performance and quality standards.",
        },
        {
          name: "Yachna",
          role: "Co-Founder",
          bio: "Yachna spearheads client operations, business strategy, and customer success at DA Software Systems. Working closely with clients from onboarding through delivery, Yachna ensures seamless communication, strong partnerships, and measurable business outcomes.",
        },
      ],
    },
    mission: "To empower organizations through innovative software, automation, AI, and digital transformation while delivering exceptional quality and long-term value.",
    vision: "To become a globally recognized software engineering company known for innovation, reliability, and customer success.",
    timeline: [
      { year: "2021", title: "Company Founded", description: "DA Software Systems opens in Pune, delivering our first automation and custom software projects." },
      { year: "2022", title: "Business Growth", description: "Expanded into healthcare and hospital management systems, growing our engineering team and client base." },
      { year: "2024", title: "AI Transformation", description: "Began building AI-powered applications, RAG systems, and intelligent automation for enterprise clients." },
      { year: "Ahead", title: "Future Vision", description: "Scaling into a globally recognised engineering partner, deepening our AI and cloud expertise." },
    ],
    values: [
      { icon: "innovation", title: "Innovation", description: "We explore new technologies and ideas to solve problems better." },
      { icon: "responsibility", title: "Responsibility", description: "We own our work and its outcomes, end to end." },
      { icon: "teamwork", title: "Teamwork", description: "We collaborate closely with clients and each other to deliver." },
      { icon: "improvement", title: "Continuous Improvement", description: "We refine our craft and processes with every project." },
      { icon: "customer", title: "Customer Success", description: "Your outcomes are how we measure our own success." },
      { icon: "quality", title: "Quality First", description: "We build things that are reliable, secure, and built to last." },
    ],
  },
  features: {
    eyebrow: "Why Businesses Choose DA Systems",
    title: "Engineering excellence, from discovery to delivery.",
    description: "A full-stack partner for every stage of your product — strategy, design, engineering, and long-term support.",
    items: [
      { icon: "discovery", title: "Business Discovery", description: "We deeply understand business challenges before writing a single line of code." },
      { icon: "strategy", title: "Strategy & Planning", description: "Architecture, roadmap, technology consulting and planning." },
      { icon: "web", title: "Website Development", description: "Modern, scalable, SEO-friendly websites built for growth." },
      { icon: "mobile", title: "Mobile Applications", description: "Android, iOS and cross-platform mobile solutions." },
      { icon: "ai", title: "Artificial Intelligence", description: "LLMs, AI Assistants, RAG Systems, Automation and AI-powered business solutions." },
      { icon: "cloud", title: "Cloud Solutions", description: "Cloud-native deployment, DevOps, CI/CD and scalable infrastructure." },
      { icon: "automation", title: "Business Automation", description: "Workflow automation, ERP, CRM and process optimization." },
      { icon: "enterprise", title: "Enterprise Software", description: "Custom enterprise-grade software designed for scalability." },
      { icon: "healthcare", title: "Healthcare Solutions", description: "Hospital Management Systems, Medical Coding Platforms and Healthcare Automation." },
      { icon: "qa", title: "Quality Assurance", description: "Automated testing, security audits and performance optimization." },
      { icon: "support", title: "Dedicated Support", description: "Long-term maintenance and technical support." },
      { icon: "modern", title: "Modern Technologies", description: "Latest frameworks, cloud services and engineering best practices." },
    ],
  },
  process: {
    eyebrow: "Our Process",
    title: "How We Build Great Software",
    subtitle: "From idea to production in six proven steps.",
    description: "Every successful product follows a repeatable engineering process that minimizes risk and maximizes quality.",
    steps: [
      { number: "01", icon: "discover", label: "Research", title: "Discover", description: "Understand business goals, users, competitors and define project scope." },
      { number: "02", icon: "plan", label: "Architecture", title: "Plan", description: "Technical architecture, timelines, milestones and delivery roadmap." },
      { number: "03", icon: "design", label: "Prototype", title: "Design", description: "Create intuitive UI/UX prototypes focused on user experience." },
      { number: "04", icon: "develop", label: "Implementation", title: "Develop", description: "Build scalable applications using modern technologies and clean architecture." },
      { number: "05", icon: "test", label: "QA", title: "Test", description: "Quality assurance, performance testing, security review and bug fixing." },
      { number: "06", icon: "launch", label: "Deployment", title: "Launch", description: "Deploy confidently with monitoring, documentation and post-launch support." },
    ],
    cta: {
      title: "Ready to Build Your Next Project?",
      description: "Let's transform your idea into a scalable digital product.",
      primaryCta: { label: "Start a Conversation", href: "#contact" },
      secondaryCta: { label: "View Our Services", href: "#features" },
    },
  },
  contact: {
    eyebrow: "Get In Touch",
    title: "Let's Connect",
    subtitle: "Whether you're looking to build software, explore AI solutions, discuss a partnership, apply for an internship, or simply ask a question — we'd love to hear from you.",
    info: {
      officeName: "DA Software Systems",
      location: "Pune, Maharashtra, India",
      businessEmail: "dasoftwaresystems@gmail.com",
      supportEmail: "dasoftwaresystems@gmail.com",
      phone: "+91 95294 18046",
      phoneHref: "tel:+919529418046",
      hours: { days: "Monday – Friday", time: "9:30 AM – 6:30 PM IST" },
      responseTime: "Usually within 24 hours",
    },
    // Icons stay hidden until a real profile URL is set in `href`.
    social: [
      { label: "LinkedIn", icon: "linkedin", href: "" },
      { label: "GitHub", icon: "github", href: "" },
      { label: "Instagram", icon: "instagram", href: "" },
      { label: "Facebook", icon: "facebook", href: "" },
      { label: "X (Twitter)", icon: "x", href: "" },
    ],
    whyContact: [
      { icon: "consultation", title: "Free Consultation", description: "Discuss your ideas with our experts." },
      { icon: "response", title: "Fast Response", description: "We typically reply within one business day." },
      { icon: "engineers", title: "Experienced Engineers", description: "Get guidance from experienced software professionals." },
      { icon: "partnership", title: "Long-term Partnership", description: "We believe in building lasting relationships." },
    ],
    finalCta: {
      title: "Need Immediate Assistance?",
      description: "Schedule a free consultation with our experts and let's discuss your business goals.",
      primaryCta: { label: "Schedule a Call", href: "tel:+919529418046" },
      secondaryCta: { label: "View Our Services", href: "#features" },
    },
    internshipBanner: {
      title: "Start Your Career with DA Software Systems",
      description: "Passionate about Software Development, Artificial Intelligence, Cloud Computing, Full-Stack Development, or Mobile Applications? Join our internship program and gain real-world experience by working on live projects under the guidance of experienced engineers.",
      benefits: [
        "Work on Real Client Projects",
        "Learn Modern Technologies",
        "AI & Cloud Exposure",
        "Mentorship from Experienced Engineers",
        "Flexible Learning Environment",
        "Internship Certificate",
        "Opportunity for Full-Time Employment based on Performance",
      ],
      primaryCta: { label: "Apply for Internship" },
      secondaryCta: { label: "Learn More", href: "#about" },
    },
  },
} as const;
