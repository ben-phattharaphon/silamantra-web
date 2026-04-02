import z from "zod";

//Register Schema
export const registerSchema = z
  .object({
    email: z.string().trim().email("Invalid email"),

    username: z.string().trim().min(2, "username is required"),

    password: z.string().min(4, "password at least 4 characters"),
    confirmPassword: z.string().min(1, "confirm password is required"),
    birth_date: z.string(),
  })
  //เช็ครหัสซ้ำ
  .refine((data) => data.password === data.confirmPassword, {
    message: "confirmPassword must match password",
    path: ["confirmPassword"],
  });

// Login Schema
export const loginSchema = z.object({
  email: z.string().trim().email("Invalid email"),
  password: z.string().min(4, "password is not correct"),
});
