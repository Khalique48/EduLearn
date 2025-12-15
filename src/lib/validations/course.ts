import { z } from 'zod';

export const courseSchema = z.object({
  title: z
    .string()
    .min(3, 'Title must be at least 3 characters')
    .max(200, 'Title cannot exceed 200 characters')
    .trim(),
  description: z
    .string()
    .min(10, 'Description must be at least 10 characters')
    .max(2000, 'Description cannot exceed 2000 characters')
    .trim(),
  instructor: z
    .string()
    .min(2, 'Instructor name must be at least 2 characters')
    .trim(),
  duration: z.string().min(1, 'Duration is required'),
  level: z.enum(['Beginner', 'Intermediate', 'Advanced']),
  category: z.string().min(2, 'Category must be at least 2 characters').trim(),
  price: z.number().min(0, 'Price cannot be negative'),
  imageUrl: z.string().url().optional().or(z.literal('')),
  isPublished: z.boolean().optional(),
});

export const courseUpdateSchema = courseSchema.partial();

export type CourseInput = z.infer<typeof courseSchema>;
export type CourseUpdateInput = z.infer<typeof courseUpdateSchema>;
