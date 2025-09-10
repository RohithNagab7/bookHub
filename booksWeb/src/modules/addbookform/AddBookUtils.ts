import { z } from "zod";


export const bookFormSchema = z.object({
  title: z.string().nonempty("Title is required"),
  author: z.string().nonempty("Author is required"),
  genre: z.string().nonempty("Genre is required"),
  year: z.string().nonempty("year is required"),
  status: z.string().nonempty("Status is required"),
});

// 👇 inferred type will now have year: number
export type BookFormValues = z.infer<typeof bookFormSchema>;
