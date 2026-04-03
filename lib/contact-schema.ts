import { z } from 'zod'

const emptyToUndef = (v: unknown) =>
  v === '' || v === null || v === undefined ? undefined : v

/** Payload koji klijent šalje na /api/contact (uključuje honeypot) */
export const contactApiSchema = z.object({
  name: z.string().trim().min(1, 'name').max(120),
  email: z.string().trim().email().max(254),
  company: z.preprocess(emptyToUndef, z.string().trim().max(200).optional()),
  message: z.preprocess(emptyToUndef, z.string().trim().max(5000).optional()),
  /** Honeypot — legitiman korisnik ostavlja prazno */
  website: z.string().optional(),
})

export type ContactApiPayload = z.infer<typeof contactApiSchema>

export function parseContactPayload(body: unknown) {
  return contactApiSchema.safeParse(body)
}
