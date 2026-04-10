import {z} from 'zod';  //zod is a TypeScript-first schema declaration and validation library. It provides a simple and intuitive way to define schemas for data validation, making it easier to ensure that your data conforms to expected formats and types.

//post validation rules - kepi readable
export const postSchema = z.object({
  title: z.string()
    .min(3, 'Title needs at least 3 characters')
    .max(100, 'Title is too long, keep it under 100 characters'),
  body: z.string()
    .min(10, 'Content should be at least 10 characters')
    .max(500, 'Content is too long, limit to 500 characters'),
});

export type PostFormData = z.infer<typeof postSchema>;  //infer the TypeScript type from the zod schema, so we can use it for type checking in our form handling logic.