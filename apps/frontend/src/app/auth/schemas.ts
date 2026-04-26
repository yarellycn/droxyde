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

export const signUpSchema = z
  .object({
    username: z
      .string()
      .min(4, "Le pseudo doit faire au moins 4 caractères")
      .max(15, "Le pseudo ne peut pas dépasser 15 caractères")
      .regex(/^[a-zA-Z0-9_]+$/, "Uniquement lettres, chiffres et _"),
    email: z.string().email("Adresse email invalide"),
    password: z
      .string()
      .min(8, "Le mot de passe doit faire au moins 8 caractères"),
    passwordConfirm: z.string(),
  })
  .superRefine((data, ctx) => {
    if (data.password.length < 8) return;

    if (!data.passwordConfirm) return;

    if (data.password !== data.passwordConfirm) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Les mots de passe ne correspondent pas",
        path: ["passwordConfirm"],
      });
    }
  });

// Envoie au login/signup
export type LoginValues = z.infer<typeof loginSchema>;
export type SignUpValues = z.infer<typeof signUpSchema>;
