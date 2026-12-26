import { z } from "zod";

export const websiteTypes = ["Online store", "Business website", "Landing page", "Portfolio", "Redesign", "Not sure yet"] as const;
export const budgets = ["Under $2,000", "$2,000 to $5,000", "$5,000 to $10,000", "Over $10,000", "Let's discuss"] as const;

/** Shared by the form and the API route, so both apply the same rules. */
export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.email("Please enter a valid email, like name@company.com.").max(200),
  business: z.string().trim().max(150).optional().default(""),
  type: z.enum(websiteTypes, { error: "Choose the type of website you need." }),
  budget: z.enum(budgets, { error: "Choose a budget range. A rough idea is fine." }),
  message: z.string().trim().min(20, "Tell us a little more, at least 20 characters.").max(5000),
  /** Honeypot: people never see it, bots fill it in. */
  website: z.string().max(200).optional().default(""),
});
export type Enquiry = z.infer<typeof enquirySchema>;

export const enquiryText = (e: Enquiry) =>
  [`Name: ${e.name}`, `Email: ${e.email}`, `Business: ${e.business || "Not given"}`, `Website type: ${e.type}`, `Budget: ${e.budget}`, "", e.message].join("\n");
