import { z } from "zod";

// The security policy blocks eval, which Zod otherwise probes for to compile faster validators.
z.config({ jitless: true });

export const REQUIREMENT_TYPES = [
  "MEP Works",
  "Fire Fighting",
  "Fire Alarm",
  "Fire Suppression",
  "Fire Extinguisher Supply",
  "Fire Extinguisher Refilling",
  "HVAC Works",
  "Annual Maintenance Contract",
  "Site Visit",
  "Other",
] as const;

export type RequirementType = (typeof REQUIREMENT_TYPES)[number];

export function isRequirementType(value: string): value is RequirementType {
  return (REQUIREMENT_TYPES as readonly string[]).includes(value);
}

export const DETAILS_MAX_LENGTH = 4000;

/** Rules shared by the browser form and the API route, so the two can never disagree. */
export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(100, "Keep your name under 100 characters."),
  company: z.string().trim().max(150, "Keep the company name under 150 characters."),
  mobile: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]+$/, "Enter a mobile number using digits only, for example +91 98765 00000.")
    .refine((value) => {
      const digits = value.replace(/\D/g, "").length;
      return digits >= 10 && digits <= 15;
    }, "Enter a mobile number with 10 to 15 digits."),
  email: z
    .string()
    .trim()
    .max(254, "Keep the email address under 254 characters.")
    .pipe(z.email("Enter an email address like name@company.com.")),
  designation: z
    .string()
    .trim()
    .min(2, "Enter your designation, for example Project Manager.")
    .max(100, "Keep your designation under 100 characters."),
  projectLocation: z
    .string()
    .trim()
    .min(2, "Enter the project location, for example Sector 62, Noida.")
    .max(150, "Keep the location under 150 characters."),
  requirement: z.enum(REQUIREMENT_TYPES, "Choose the type of requirement."),
  details: z
    .string()
    .trim()
    .min(10, "Describe the scope in at least 10 characters.")
    .max(DETAILS_MAX_LENGTH, `Keep the details under ${DETAILS_MAX_LENGTH} characters.`),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;
export type EnquiryField = keyof Enquiry;

export type EnquiryErrorCode =
  | "invalid_request"
  | "validation"
  | "attachment"
  | "rate_limited"
  | "not_configured"
  | "delivery_failed";

export type EnquiryResponse =
  | { readonly ok: true }
  | {
      readonly ok: false;
      readonly code: EnquiryErrorCode;
      readonly message: string;
      readonly fieldErrors?: Partial<Record<EnquiryField, string>>;
    };
