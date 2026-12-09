import { z } from 'zod'

export const contactSchema = z.object({
  firstName: z.string().trim().min(1).max(100),
  lastName: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(50),
  message: z.string().trim().max(5000),
  website: z.string().max(0),
  submissionId: z.string().uuid(),
}).strict()