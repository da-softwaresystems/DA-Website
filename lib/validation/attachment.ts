// Shared by the contact form and the contact API so both enforce the same limits.
// Kept free of zod so the form does not pull it into the browser bundle.
export const ALLOWED_ATTACHMENT_EXTENSIONS = ["pdf", "doc", "docx", "jpg", "jpeg", "png"] as const;
export const ALLOWED_ATTACHMENT_MIME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/jpeg",
  "image/png",
] as const;
export const MAX_ATTACHMENT_SIZE_BYTES = 5 * 1024 * 1024;

export type AttachmentValidationResult = { valid: true; file: File | null } | { valid: false; error: string };

export function validateAttachment(file: File | null): AttachmentValidationResult {
  if (!file || file.size === 0) return { valid: true, file: null };

  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  const hasAllowedExtension = (ALLOWED_ATTACHMENT_EXTENSIONS as readonly string[]).includes(extension);
  const hasAllowedType = (ALLOWED_ATTACHMENT_MIME_TYPES as readonly string[]).includes(file.type);

  // Browsers report an empty type when the OS does not know the format, so only a conflicting type is refused.
  if (!hasAllowedExtension || (file.type && !hasAllowedType)) {
    return { valid: false, error: "Attachment must be a PDF, DOC, DOCX, JPG, JPEG, or PNG file." };
  }
  if (file.size > MAX_ATTACHMENT_SIZE_BYTES) {
    return { valid: false, error: "Attachment must be 5 MB or smaller." };
  }
  return { valid: true, file };
}
