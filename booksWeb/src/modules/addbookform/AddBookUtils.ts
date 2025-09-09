import { z } from "zod";

export const bookFormSchema = z.object({
  title: z.string().nonempty("Title is required"),
  author: z.string().nonempty("Author is required"),
  genre: z.string().nonempty("Genre is required"), // must match select key
  year: z
    .number({ invalid_type_error: "Published Year must be a number" })
    .int("Year must be an integer")
    .min(1000, "Enter a valid year")
    .max(new Date().getFullYear(), "Year cannot be in the future"),
  status: z.string().nonempty("Status is required"), // must match select key
});

export type BookFormValues = z.infer<typeof bookFormSchema>;
