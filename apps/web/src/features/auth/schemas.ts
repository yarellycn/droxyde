import { z } from "zod";

// Schéma de validation pour signin
export const loginSchema = z.object({
  identifier: z
    .string()
    .min(1, "L'identifiant est requis (email ou nom d'utilisateur)"),
  password: z
    .string()
    .min(8, "Le mot de passe doit faire au moins 8 caractères"),
});

// Schéma de validation pour signup
export const signUpSchema = z
  .object({
    username: z
      .string()
      .min(3, "Le nom d'utilisateur doit faire au moins 3 caractères")
      .max(20, "Le nom d'utilisateur est trop long"),
    email: z.email("Adresse email invalide"),
    password: z
      .string()
      .min(8, "Le mot de passe doit faire au moins 8 caractères"),
    passwordConfirm: z.string().min(8, "La confirmation est requise"),
  })
  .refine((data) => data.password === data.passwordConfirm, {
    message: "Les mots de passe ne correspondent pas",
    path: ["passwordConfirm"],
  });

// Envoie au login/signup
export type LoginValues = z.infer<typeof loginSchema>;
export type SignUpValues = z.infer<typeof signUpSchema>;
