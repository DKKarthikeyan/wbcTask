import z from "zod";





export const commentSchema = z.object({
  name: z.string().min(4, "Should contain atleast 4 letters"),
  email: z.string().nonempty("Email is required").email("Invalid email format"),
  body: z.string().min(10, "Should contain minimum of 10 letters"),
});