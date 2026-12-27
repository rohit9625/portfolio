import { z } from "zod";
import type { InquiryCurrency } from "@/lib/locale";

export const projectTypeOptions = [
  "Native Android App",
  "React Native App",
  "Backend / API Engineering",
  "Existing App Maintenance & Fixes",
  "Full-Time / Contract Role",
  "Agency Collaboration",
  "Other",
] as const;

export const usdBudgetRangeOptions = [
  "Prefer not to say",
  "Under $2,500",
  "$2,500 – $5,000",
  "$5,000 – $10,000",
  "$10,000+",
  "Salaried / Ongoing Retainer",
] as const;

export const inrBudgetRangeOptions = [
  "Prefer not to say",
  "Under ₹50,000",
  "₹50,000 – ₹1,50,000",
  "₹1,50,000 – ₹4,00,000",
  "₹4,00,000+",
  "Salaried / Ongoing Retainer",
] as const;

export const budgetRangeOptionsByCurrency: Record<
  InquiryCurrency,
  readonly string[]
> = {
  USD: usdBudgetRangeOptions,
  INR: inrBudgetRangeOptions,
};

export const budgetRangeOptions = [
  "Prefer not to say",
  "Under $2,500",
  "$2,500 – $5,000",
  "$5,000 – $10,000",
  "$10,000+",
  "Under ₹50,000",
  "₹50,000 – ₹1,50,000",
  "₹1,50,000 – ₹4,00,000",
  "₹4,00,000+",
  "Salaried / Ongoing Retainer",
] as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Enter an email address in the format you@example.com.")
    .max(150, "Email address must be 150 characters or fewer."),
  company: z
    .string()
    .trim()
    .max(120, "Company name must be 120 characters or fewer.")
    .optional()
    .default(""),
  projectType: z.enum(projectTypeOptions, {
    error: "Please select a project or inquiry type.",
  }),
  budgetRange: z
    .enum(budgetRangeOptions)
    .optional()
    .or(z.literal(""))
    .default(""),
  message: z
    .string()
    .trim()
    .min(20, "Please share a bit more detail (at least 20 characters).")
    .max(3000, "Message must be 3,000 characters or fewer."),
  // Honeypot field — legitimate users never fill this out
  website: z.string().max(200).optional().default(""),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
