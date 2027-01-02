import { z } from "zod";
export const demoFieldsSchema = z.object({
  name: z.string().trim().min(2, "Enter a fictional display name."),
  region: z.string().trim().min(2, "Enter a demo region."),
  email: z.string().trim().email("Enter a fictional email address."),
  bio: z.string().trim().min(10, "Add at least 10 characters to the demo biography."),
  response: z.string().trim().min(5, "Add a sample response."),
  document: z.string().min(1, "Choose the sample document."),
});
export type DemoFields = z.infer<typeof demoFieldsSchema>;
const stepFields: (keyof DemoFields)[][] = [
  ["name"],
  ["region", "email"],
  ["bio"],
  ["response"],
  ["document"],
];
export function validateStep(fields: DemoFields, step: number): string | undefined {
  const keys = stepFields[step];
  if (!keys) return undefined;
  const result = demoFieldsSchema.safeParse(fields);
  if (result.success) return undefined;
  return result.error.issues.find((issue) => keys.includes(issue.path[0] as keyof DemoFields))
    ?.message;
}
