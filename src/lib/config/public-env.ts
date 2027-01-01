import { z } from "zod";
export const publicEnvSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.url(),
  NEXT_PUBLIC_SUPABASE_URL: z.url().optional(),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z.string().min(1).optional(),
});
export function parsePublicEnv(input: Record<string, string | undefined>) {
  const normalized = Object.fromEntries(
    Object.entries(input).map(([key, value]) => [key, value === "" ? undefined : value]),
  );
  const result = publicEnvSchema.safeParse(normalized);
  if (!result.success) throw new Error("Invalid public environment configuration");
  return result.data;
}
