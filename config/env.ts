import { z } from "zod";

// process.env is parsed through zod exactly once, here. Nothing else
// in the codebase should read process.env.X directly — import `env`
// from this module instead. See ARCHITECTURE.md, rule 7.
const envSchema = z.object({
  NEXT_PUBLIC_API_BASE_URL: z.string().url().default("http://localhost:3000/api"),
});

export const env = envSchema.parse({
  NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
});
