import { z } from "zod";
import { INQUIRY_TYPES, MESSAGE_MAX_LENGTH, MESSAGE_MIN_LENGTH } from "@/components/contact/form-options";

const INQUIRY_TYPE_VALUES = INQUIRY_TYPES.map((type) => type.value) as [string, ...string[]];
const PHONE_PATTERN = /^[+]?[\d\s-]{7,15}$/;

function optionalTrimmed(max: number) {
  return z.string().trim().max(max).optional().default("");
}

export const contactFormSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(120, "Name is too long."),
  email: z.string().trim().min(1, "Please enter your email address.").email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(20)
    .optional()
    .default("")
    .refine((value) => value === "" || PHONE_PATTERN.test(value), "Please enter a valid phone number."),
  company: optionalTrimmed(150),
  inquiryType: z.enum(INQUIRY_TYPE_VALUES, { message: "Please select a valid inquiry type." }),
  subject: z.string().trim().min(1, "Please add a subject.").max(150, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(MESSAGE_MIN_LENGTH, `Please tell us a little more (at least ${MESSAGE_MIN_LENGTH} characters).`)
    .max(MESSAGE_MAX_LENGTH, `Message must be under ${MESSAGE_MAX_LENGTH} characters.`),
  preferredContact: optionalTrimmed(40),
  budget: optionalTrimmed(60),
  timeline: optionalTrimmed(60),
  // Sent only for the inquiry types that show these fields.
  productName: optionalTrimmed(150),
  priority: optionalTrimmed(20),
  yearsExperience: optionalTrimmed(60),
  careerLinkedin: optionalTrimmed(300),
  college: optionalTrimmed(200),
  degree: optionalTrimmed(200),
  graduationYear: optionalTrimmed(60),
  skills: optionalTrimmed(300),
  portfolio: optionalTrimmed(300),
  internLinkedin: optionalTrimmed(300),
  whyIntern: optionalTrimmed(2000),
  consent: z.string().refine((value) => value === "true", "Please confirm you're okay being contacted."),
});

export type ContactSubmission = z.infer<typeof contactFormSchema>;

export type ContactValidationErrors = Partial<Record<keyof ContactSubmission, string>>;

export type ContactParseResult =
  | { success: true; data: ContactSubmission }
  | { success: false; errors: ContactValidationErrors };

export function parseContactFormData(formData: FormData): ContactParseResult {
  const raw = {
    name: formData.get("name") ?? "",
    email: formData.get("email") ?? "",
    phone: formData.get("phone") ?? "",
    company: formData.get("company") ?? "",
    inquiryType: formData.get("inquiryType") ?? "",
    subject: formData.get("subject") ?? "",
    message: formData.get("message") ?? "",
    preferredContact: formData.get("preferredContact") ?? "",
    budget: formData.get("budget") ?? "",
    timeline: formData.get("timeline") ?? "",
    productName: formData.get("productName") ?? "",
    priority: formData.get("priority") ?? "",
    yearsExperience: formData.get("yearsExperience") ?? "",
    careerLinkedin: formData.get("careerLinkedin") ?? "",
    college: formData.get("college") ?? "",
    degree: formData.get("degree") ?? "",
    graduationYear: formData.get("graduationYear") ?? "",
    skills: formData.get("skills") ?? "",
    portfolio: formData.get("portfolio") ?? "",
    internLinkedin: formData.get("internLinkedin") ?? "",
    whyIntern: formData.get("whyIntern") ?? "",
    consent: formData.get("consent") ?? "",
  };

  const result = contactFormSchema.safeParse(raw);
  if (result.success) return { success: true, data: result.data };

  const errors: ContactValidationErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as keyof ContactSubmission;
    if (!errors[key]) errors[key] = issue.message;
  }
  return { success: false, errors };
}
