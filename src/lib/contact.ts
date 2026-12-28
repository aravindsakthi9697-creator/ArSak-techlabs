import { z } from "zod";

export const websiteTypes = ["Custom website", "Online store", "Promotional page", "Business website", "Landing page", "Redesign", "Shopify store", "Not sure yet"] as const;
export const budgets = ["€399 to €799", "€799 to €1,499", "€1,499 to €3,000", "Over €3,000", "Custom quote"] as const;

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
