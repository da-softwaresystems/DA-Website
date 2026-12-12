// Product claims on this page are limited to capabilities verified in each
// product's codebase and release documentation. Keep them that way: anything
// planned belongs in `upcomingModules`, never in `capabilities`.

export type ProductIcon =
  | "organization" | "patient" | "opd" | "billing"
  | "student" | "membership" | "payment" | "dues" | "dashboard" | "reports"
  | "orders" | "menu" | "offline";

export type UpcomingIcon = "ipd" | "investigation" | "modules";

export type Capability = { icon: ProductIcon; title: string; summary: string; items: readonly string[] };

export type ProductStatus = {
  stage: "available" | "development" | "upcoming";
  label: string;
  detail: string;
};

export type Product = {
  id: string;
  name: string;
  shortName: string;
  category: string;
  icon: "healthcare" | "library" | "restaurant";
  status: ProductStatus;
  headline: string;
  summary: string;
  description: readonly string[];
  audience: readonly string[];
  capabilitiesTitle: string;
  capabilities: readonly Capability[];
  scopeNote?: string;
  benefits: readonly string[];
  // Leave unset until the demo destination is decided; the button then renders display-only.
  demoHref?: string;
};

export const productsIntro = {
  eyebrow: "Our Products",
  title: "Software products built for real-world operations.",
  description: "Alongside custom engineering, DA Software Systems builds and maintains its own software products for healthcare organisations, study libraries, and restaurants.",
  metaDescription: "Explore ArovaNexa Hospital Management System for OPD, patient, and billing operations, Study Library App for student and fee management, and RestroOne for restaurant billing and POS.",
} as const;

export const hms: Product = {
  id: "arovanexa-hms",
  name: "ArovaNexa Hospital Management System (HMS)",
  shortName: "ArovaNexa HMS",
  category: "Healthcare Software · Hospital Management",
  icon: "healthcare",
  status: { stage: "available", label: "Available for pilot", detail: "OPD release, offered for supervised pilot deployments." },
  headline: "One Platform. Multiple Healthcare Operations.",
  summary: "A modular hospital management platform for patient registration, OPD operations, hospital services, and billing across one or many branches.",
  description: [
    "ArovaNexa HMS is a modular hospital management platform designed to help healthcare organisations manage patient care, OPD operations, hospital services, billing, and organisational workflows through a structured, organisation-aware system.",
    "The platform supports healthcare organisations operating across trusts, franchises, hospitals, and branches, with organisation-level data separation and role-based access control. The current release focuses on outpatient department (OPD) operations.",
  ],
  audience: [
    "Hospitals and multispecialty healthcare organisations",
    "Individual hospitals and clinics",
    "Hospital trusts managing multiple facilities",
    "Healthcare franchise operators",
    "Organisations operating multiple hospital branches",
    "Hospital administrators and operational teams",
  ],
  capabilitiesTitle: "What the current release covers",
  capabilities: [
    {
      icon: "organization",
      title: "Multi-Organisation Management",
      summary: "An organisation-aware structure that scales from a single hospital to multi-branch groups.",
      items: [
        "Trust → Franchise → Branch organisation structure, configured by administrators",
        "Patient identity held at trust level, so a patient can be found across branches of the same trust",
        "Visits, appointments, billing, and reports kept separate for each branch",
        "Role-based access for administrators, front desk, doctors, nurses, and master-data teams",
        "Users can hold several roles, with a primary role that sets their workspace",
        "Access to another trust's records is refused",
      ],
    },
    {
      icon: "patient",
      title: "Patient Management",
      summary: "Structured patient records, available to authorised staff within their organisational scope.",
      items: [
        "Patient registration with demographic details",
        "Unique, system-generated MRN for every patient within a trust",
        "Search, view, and update patient records",
        "Patient allergy recording to support clinical safety",
        "Encounter history available during consultation",
      ],
    },
    {
      icon: "opd",
      title: "OPD Management",
      summary: "The full outpatient day — from booking and check-in to consultation and follow-up.",
      items: [
        "Appointment booking and an appointment diary with status filters",
        "Walk-in patient registration and appointment check-in",
        "Daily OPD token series per branch, with a token display screen",
        "Doctor-specific queues, with “Complete & Next” for the next patient",
        "Consultation workspace for vitals, complaints, diagnosis, prescription, and investigation advice",
        "Printable prescriptions and follow-up scheduling",
        "OPD reports for daily activity, doctors, appointments, queues, and new patients",
      ],
    },
    {
      icon: "billing",
      title: "Billing & Hospital Services",
      summary: "Branch-priced hospital services and OPD billing, with server-calculated totals.",
      items: [
        "Hospital service catalogue — consultation, follow-up, registration, investigation, procedure, injection, and more",
        "Branch-specific service rates, managed by authorised configuration roles",
        "Charges suggested from the completed consultation and advised tests, confirmed by the front desk",
        "Bills with sequential, branch-specific bill numbers and totals calculated by the system",
        "Full or partial payment recording by cash, UPI, card, or other modes",
        "Printable payment receipts and a daily billed-and-collected summary",
        "Bills and payments kept within the branch that issued them",
      ],
    },
  ],
  scopeNote: "Current billing scope: OPD bills, payment recording, and receipts. Refunds, credit notes, discounts, and tax handling are not part of the current release.",
  benefits: [
    "Organise patient registration, appointments, and OPD workflows in one system",
    "Support structured operations across multiple healthcare entities and branches",
    "Manage hospital services, branch pricing, and OPD billing consistently",
    "Maintain organisational boundaries and role-based access permissions",
    "Build on a modular platform that expands as additional hospital modules become available",
  ],
};

export const hmsUpcoming = {
  eyebrow: "Roadmap",
  title: "Expanding the HMS Platform",
  description: "The following modules are planned and are not part of the current release. Scope and timing are subject to change.",
  modules: [
    { icon: "ipd", title: "Inpatient Department (IPD)", description: "Planned inpatient admission, patient-stay, and related hospital workflows." },
    { icon: "investigation", title: "Investigation Management", description: "Planned investigation-related workflows, subject to the finalised scope. Builds on the investigation advice and pricing in the current release." },
    { icon: "modules", title: "Additional Hospital Modules", description: "Further capabilities may be introduced as the platform evolves." },
  ] satisfies readonly { icon: UpcomingIcon; title: string; description: string }[],
} as const;

export const studyLibrary: Product = {
  id: "study-library-app",
  name: "Study Library App",
  shortName: "Study Library App",
  category: "Library Management Software",
  icon: "library",
  status: { stage: "available", label: "Available", detail: "Version 1.0 for Android. Request a demo to get access." },
  headline: "Manage Your Study Library Smarter.",
  summary: "A digital management app for study library owners to organise students, memberships, fee payments, and dues.",
  description: [
    "Study Library App is a digital management solution designed to help study library owners organise student records, memberships, fee payments, and fee-due tracking through a centralised interface.",
  ],
  audience: [
    "Study library owners",
    "Reading room operators",
    "Student study centres",
    "Library administrators",
  ],
  capabilitiesTitle: "Features",
  capabilities: [
    {
      icon: "student",
      title: "Student Management",
      summary: "Every student's details in one organised place.",
      items: [
        "Student registration with library-specific defaults",
        "View, search, and filter the student list",
        "Detailed student profiles",
        "Active and inactive student tracking",
      ],
    },
    {
      icon: "membership",
      title: "Membership & Fees",
      summary: "Fee settings that match how your library runs.",
      items: [
        "Seat, deposit, and monthly fee configuration",
        "Optional locker and late-fine settings",
        "Library profile and settings management",
      ],
    },
    {
      icon: "payment",
      title: "Payments & Receipts",
      summary: "A clear record of every fee received.",
      items: [
        "Manual payment entry for cash and UPI",
        "Payment history for each student",
        "PDF payment receipts",
      ],
    },
    {
      icon: "dues",
      title: "Due Tracking",
      summary: "Know who owes what, and when.",
      items: [
        "Due-fee counts and alerts on the dashboard",
        "Upcoming-dues, overdue, and defaulter lists",
      ],
    },
    {
      icon: "dashboard",
      title: "Librarian Dashboard",
      summary: "A quick view of the library at a glance.",
      items: [
        "Totals for all, active, inactive, and due students",
        "Quick navigation to students, payments, reports, and settings",
      ],
    },
    {
      icon: "reports",
      title: "Reports",
      summary: "Operational and collection reports out of the box.",
      items: [
        "Paid-today, monthly collection, and deposit collection reports",
        "Seat, locker, course-wise, and payment-method reports",
        "New admission reports and student export to Excel",
      ],
    },
  ],
  benefits: [
    "Keep student information organised in one place",
    "Track membership and fee records",
    "Maintain a complete payment history for every student",
    "Monitor pending and upcoming fees",
    "Reduce manual record-keeping and register work",
  ],
};

export const restroOne: Product = {
  id: "restroone",
  name: "RestroOne",
  shortName: "RestroOne",
  category: "Restaurant & Hotel POS and Billing Software",
  icon: "restaurant",
  status: { stage: "available", label: "Available", detail: "Version 1.0 for Windows PCs." },
  headline: "Simplify Restaurant Billing and Order Management.",
  summary: "An offline-first Windows app for taking orders, billing, recording cash and UPI payments, and reviewing daily sales.",
  description: [
    "RestroOne is a Windows desktop app that takes a restaurant from order entry to final bill, payment, and daily sales report in one place.",
    "It works without an internet connection. All business data is stored locally on your own computer, with verified backups you control.",
  ],
  audience: [
    "Restaurants and hotel dining outlets",
    "Snack centres and quick-service counters",
    "Owners who need billing without depending on the internet",
  ],
  capabilitiesTitle: "Features",
  capabilities: [
    {
      icon: "orders",
      title: "Order Management",
      summary: "Fast order entry at the counter.",
      items: [
        "Dine-in and takeaway orders",
        "Table number on dine-in orders",
        "Menu search and keyboard shortcuts",
        "Save drafts, or hold and resume orders",
      ],
    },
    {
      icon: "menu",
      title: "Menu Management",
      summary: "Keep categories, items, and prices up to date.",
      items: [
        "Menu categories and priced items",
        "Activate or deactivate items and categories",
        "Search and filter the menu",
      ],
    },
    {
      icon: "billing",
      title: "Billing",
      summary: "Consistent bills with a clear audit trail.",
      items: [
        "Percentage or fixed-amount discounts",
        "Optional tax at a rate you set",
        "Automatic daily bill numbers",
        "Finalised bills are locked; voids need a recorded reason",
      ],
    },
    {
      icon: "payment",
      title: "Payments & Receipts",
      summary: "Track what was paid and what is still due.",
      items: [
        "Manual cash and UPI payment recording",
        "Paid, partially paid, and unpaid bill status",
        "Payment reversals with a recorded reason",
        "PDF receipts saved to your computer",
      ],
    },
    {
      icon: "reports",
      title: "Dashboard & Reports",
      summary: "See how the day is going at a glance.",
      items: [
        "Today's sales, collections, outstanding amount, and open orders",
        "Day-by-day sales reports for any date range",
        "Cash and UPI collection totals",
        "Bill history with date filters",
      ],
    },
    {
      icon: "offline",
      title: "Offline Data & Backup",
      summary: "Your data stays on your computer.",
      items: [
        "Works without an internet connection",
        "Local SQLite database",
        "Verified backups to any folder or USB drive",
        "Restore with an automatic safety copy",
      ],
    },
  ],
  scopeNote: "Current scope: one Windows PC per installation. Cloud backup, multi-device sync, and payment gateway integration are not part of the current release.",
  benefits: [
    "Keep billing running when the internet is down",
    "Replace handwritten bills with consistent, numbered ones",
    "Know what was collected in cash and by UPI each day",
    "See unpaid and partially paid bills",
    "Keep control of your own business data",
  ],
};

// Order here is the order on the page.
export const products: readonly Product[] = [hms, studyLibrary, restroOne];
