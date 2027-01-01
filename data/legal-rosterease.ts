import type { LegalDocument } from "@/data/legal";
import { siteConfig } from "@/data/site";

// The RosterEase phone app's own legal pages. Google Play and the App Store link to them, so keep the addresses.
// Each statement describes what the app and its server really do: change the text when they change, and the answers in
// Play Console (Data safety) with it.
const product = "RosterEase";
const effectiveDate = "January 1, 2027";
const { email } = siteConfig.contact;
const privacyPath = "/rosterease/privacy-policy";
const deletionPath = "/rosterease/account-deletion";

const footerLinks = [
  { label: "RosterEase privacy policy", href: privacyPath },
  { label: "RosterEase account deletion", href: deletionPath },
] as const;

export const rosterEasePrivacyPolicy: LegalDocument = {
  product,
  footerLinks,
  eyebrow: "Legal",
  title: "Privacy Policy",
  subtitle: "RosterEase mobile app for hospital nursing staff",
  effectiveDate,
  intro: [
    "RosterEase is a duty roster app for the nursing staff of hospitals that use our hospital software. Staff use it to see their shifts, ask for leave, swap shifts and receive roster notices.",
    "This page explains what information the app uses, why, who can see it and what choices you have. It applies to the RosterEase app on Android and iPhone.",
  ],
  sections: [
    {
      id: "who-is-responsible",
      title: "Who is responsible for your information",
      icon: "control",
      blocks: [
        { kind: "text", body: "You can use RosterEase only if your hospital has given you an account. Your hospital decides which staff information is kept, how it is used for rostering and how long it is kept." },
        { kind: "text", body: "DA Software Systems develops the app and processes the information for your hospital. Your hospital may also show you its own consent text in the app." },
      ],
    },
    {
      id: "information-we-collect",
      title: "Information the app uses",
      icon: "database",
      blocks: [
        { kind: "text", body: "Your hospital enters some of this information. You add the rest yourself in the app." },
        {
          kind: "list",
          items: [
            "Account: your name, username, role, employee number, mobile number and email address",
            "Work: your ward, skills, shifts, leave, swaps, shift preferences and the notes or reasons you type",
            "Details you choose to add: photo, second phone number, address, gender, date of birth and blood group",
            "Emergency contact: the person's name, phone number and relation to you",
            "Qualifications: your highest qualification, institute, year and years of experience",
            "Consent: which consent text you accepted or withdrew, and when",
          ],
        },
        { kind: "text", body: "Leave requests and the reasons you type may say something about your health. Please write only what your hospital needs to know." },
        { kind: "text", body: "The app does not ask for your location or your contacts. It does not show advertisements and has no advertising or usage-tracking tools. Your information is not sold." },
      ],
    },
    {
      id: "device-information",
      title: "Information about your phone and sign-in",
      icon: "device",
      blocks: [
        {
          kind: "list",
          items: [
            "A random phone ID, made by the app, so that your account is used on one phone at a time",
            "Whether the phone is Android or iPhone, when you signed in and when the app was last used",
            "A notification token, so that roster notices reach your phone",
            "A security record of sign-ins and important actions, with the time and internet (IP) address",
          ],
        },
        { kind: "text", body: "The phone ID is not your phone's serial number, IMEI or advertising ID. It is used only to protect your account." },
        { kind: "text", body: "If you unlock the app with a fingerprint or your face, your phone does the check. The app only learns whether it succeeded, and never receives your fingerprint or face data." },
      ],
    },
    {
      id: "how-we-use-information",
      title: "How the information is used",
      icon: "usage",
      blocks: [
        {
          kind: "list",
          items: [
            "Signing you in and protecting your account",
            "Planning rosters and showing your shifts",
            "Handling leave, swaps and open shifts",
            "Sending you roster notices",
            "Helping your hospital reach you or your emergency contact",
            "Finding and fixing problems, and keeping the service secure",
          ],
        },
      ],
    },
    {
      id: "who-can-see-it",
      title: "Who can see it",
      icon: "shield",
      blocks: [
        {
          kind: "list",
          items: [
            "Authorised people at your hospital, such as ward in-charges, nursing administration and system administrators, according to their role",
            "Colleagues, who can see limited details such as your name and shifts, for example to arrange a swap",
            "Our support team, when it is needed to run the service or solve a problem",
            "The service providers named below",
          ],
        },
        { kind: "text", body: "We may also share information if the law requires it." },
      ],
    },
    {
      id: "third-party-services",
      title: "Services we use",
      icon: "plug",
      blocks: [
        {
          kind: "list",
          items: [
            "Google Firebase Cloud Messaging delivers notifications. It receives your notification token and the text of the notice",
            "Google Firebase Authentication sends and checks the code when you sign in with your mobile number. It receives that number and technical information used to prevent misuse",
            "A hosting provider runs the servers on which your hospital's information is stored",
          ],
        },
        { kind: "text", body: "Google may process this information outside India, under its own privacy policy. If you sign in with a username and password instead, your mobile number is not sent to Google for sign-in." },
        { kind: "link", href: "https://policies.google.com/privacy", label: "Google privacy policy" },
      ],
    },
    {
      id: "application-permissions",
      title: "App permissions",
      icon: "key",
      blocks: [
        {
          kind: "list",
          items: [
            "Internet: to reach your hospital's server",
            "Notifications: to tell you about shifts and requests. You can refuse or switch this off",
            "Fingerprint or face unlock: optional, to lock the app",
            "Vibration: a short buzz when you tap or confirm something",
            "Photo: only the picture you choose for your profile",
          ],
        },
      ],
    },
    {
      id: "data-storage",
      title: "Storage, security and how long we keep it",
      icon: "cloud",
      blocks: [
        { kind: "text", body: "Information travels between the app and the server over an encrypted connection (HTTPS). Your sign-in is kept in your phone's secure storage, and passwords are stored on the server only in a protected form that cannot be read back." },
        { kind: "text", body: "No system is completely secure. If you think someone else has used your account, change your password and tell your hospital administrator." },
        { kind: "text", body: "Your hospital decides how long roster, leave and employment records are kept, because it may need them by law. Backup copies are removed as they expire." },
      ],
    },
    {
      id: "user-control",
      title: "Your choices",
      icon: "control",
      blocks: [
        {
          kind: "list",
          items: [
            "See, correct or remove the details you added, under My details in the app",
            "Ask your hospital to correct information that only it can change",
            "Withdraw your consent under Account, if your hospital asked for it in the app. You can then see your past duties but are no longer put on the roster",
            "Switch off notifications, or sign out, at any time",
            "Ask for your account and personal information to be deleted",
          ],
        },
        { kind: "link", href: deletionPath, label: "Request account deletion" },
      ],
    },
    {
      id: "childrens-privacy",
      title: "Children's privacy",
      icon: "children",
      blocks: [
        { kind: "text", body: "RosterEase is for hospital staff. It is not intended for anyone under 18, and we do not knowingly collect information from children." },
      ],
    },
    {
      id: "changes-to-this-policy",
      title: "Changes to this policy",
      icon: "refresh",
      blocks: [
        { kind: "text", body: "We may update this policy when the app or the law changes. The new text is posted on this page with a new effective date." },
      ],
    },
    {
      id: "contact-us",
      title: "Questions and complaints",
      icon: "mail",
      blocks: [
        { kind: "text", body: "Please ask your hospital first about your roster, leave or staff record. For questions or complaints about the app or this policy, write to us." },
        { kind: "note", title: "Developer", body: `DA Software Systems, ${siteConfig.contact.address}`, email },
      ],
    },
  ],
  cta: {
    title: "Questions about your data?",
    description: "Write to us and mention RosterEase and the name of your hospital.",
  },
};

export const rosterEaseAccountDeletion: LegalDocument = {
  product,
  footerLinks,
  eyebrow: "Legal",
  title: "Account Deletion Request",
  subtitle: "RosterEase mobile app for hospital nursing staff",
  effectiveDate,
  intro: [
    "This page explains how to ask for your RosterEase account and personal information to be deleted. RosterEase is developed by DA Software Systems.",
    "Your hospital creates your account and is responsible for your staff record, so we check each request with your hospital before anything is deleted.",
  ],
  sections: [
    {
      id: "how-to-request-deletion",
      title: "How to ask for deletion",
      icon: "send",
      blocks: [
        { kind: "text", body: "Ask your hospital's administrator to delete your RosterEase account, or send us an email." },
        {
          kind: "note",
          title: "Send your request to",
          email,
          body: "Please include:",
          items: [
            "Your full name",
            "The name of your hospital",
            "Your RosterEase username or employee number",
            "Whether you want the whole account deleted, or only some of your information",
          ],
        },
        { kind: "text", body: "Never send us your password or a sign-in code. You do not need the app to make a request." },
      ],
    },
    {
      id: "data-that-will-be-deleted",
      title: "What is deleted",
      icon: "trash",
      blocks: [
        { kind: "text", body: "Once your request is confirmed, you can no longer sign in, and we delete:" },
        {
          kind: "list",
          items: [
            "Your sign-in account",
            "The phone ID and notification token",
            "Your profile photo",
            "The personal details you added, such as address, date of birth and blood group",
            "Your emergency contact",
            "Your shift preferences",
          ],
        },
      ],
    },
    {
      id: "data-that-may-be-retained",
      title: "What may be kept",
      icon: "archive",
      blocks: [
        { kind: "text", body: "Your hospital may have to keep some records as your employer, for as long as the law or its own rules require:" },
        {
          kind: "list",
          items: [
            "Your name and employee number in past rosters, attendance and leave records",
            "Records of approvals, consent and changes",
            "Security records of sign-ins",
            "Backup copies, until they expire",
          ],
        },
      ],
    },
    {
      id: "delete-some-information",
      title: "Deleting only some information",
      icon: "control",
      blocks: [
        { kind: "text", body: "You can keep your account and remove your photo or the details you added yourself, under My details in the app." },
        { kind: "text", body: "Removing the app from your phone does not delete your account. Sign out first, so that notifications stop." },
      ],
    },
    {
      id: "processing-time",
      title: "How long it takes",
      icon: "clock",
      blocks: [
        { kind: "text", body: "Requests are usually completed within 30 days after your hospital has confirmed them. We tell you when it is done, and what has to be kept." },
      ],
    },
    {
      id: "contact",
      title: "Contact",
      icon: "mail",
      blocks: [
        { kind: "text", body: "Our privacy policy explains what information the app uses and why." },
        { kind: "link", href: privacyPath, label: "RosterEase privacy policy" },
        { kind: "note", title: "Developer", body: "DA Software Systems", email },
      ],
    },
  ],
  cta: {
    title: "Ready to delete your account?",
    description: "Write to us with your name, your hospital and your username. We will confirm when it is done.",
  },
};
