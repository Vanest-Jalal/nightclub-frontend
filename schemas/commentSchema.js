import { z } from "zod";

export const commentZod = z.object({
  name: z
   .string()
   .trim()
   .min(2, "Enter at least 2 letters")
   .regex(
      /^[\p{L} ]+$/u,
      "Enter a valid name.",
   ),

  email: z
  .email("Enter a valid email"),


  content: z
  .string()
  .trim()
  .min(2, "Enter at least 2 characters"),
});

export const initialComment = {
    name:"",
    email:"",
    content:"",
};
