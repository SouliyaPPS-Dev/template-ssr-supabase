import { z } from 'zod'

export interface LoginPhoneForm {
  phone: string
  password: string
}

export const loginSchema = z.object({
  phone: z.string().min(1, 'Phone number is required'),
  password: z.string().min(1, 'Password is required'),
})

export type LoginForm = z.infer<typeof loginSchema>

export const registerSchema = z
  .object({
    username: z.string().min(1, 'Username must be at least 1 characters'),
    name: z.string().optional().or(z.literal('')),
    phone_number: z
      .string()
      .min(7, 'Phone number must be at least 7 characters'),
    email: z.string().optional().or(z.literal('')),
    emailVisibility: z.boolean().default(true).optional(),
    avatar: z.string().optional(),
    password: z.string().min(4, 'Password must be at least 4 characters'),
    passwordConfirm: z.string().min(4, 'Please confirm your password'),
    address_id: z.string().optional(),
    status: z.boolean().default(true).optional(),
    verified: z.boolean().default(true).optional(),
  })
  .refine((data) => data.password === data.passwordConfirm, {
    message: "Passwords don't match",
    path: ['passwordConfirm'],
  })

export type RegisterForm = z.infer<typeof registerSchema>

// =============================================================================
// TYPES
// =============================================================================

export interface CustomerRecord {
  id: string
  username: string
  name?: string
  phone_number: string
  email?: string
  avatar?: string
  status: boolean
  verified: boolean
  created: string
  updated: string
}

export interface AuthResult {
  token: string
  record: CustomerRecord
}
