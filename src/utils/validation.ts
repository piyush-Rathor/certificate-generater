import { z } from 'zod';

// Common validation schemas
export const StringSchema = z.string().min(1, 'This field is required');

export const EmailSchema = z.string().email('Invalid email address');

export const PasswordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character');

export const PhoneSchema = z.string().regex(/^\+?[1-9]\d{1,14}$/, 'Invalid phone number');

export const URLSchema = z.string().url('Invalid URL');

export const DateSchema = z.string().refine((date) => !isNaN(Date.parse(date)), {
  message: 'Invalid date',
});

export const PaginationSchema = z.object({
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(100).default(10),
});
