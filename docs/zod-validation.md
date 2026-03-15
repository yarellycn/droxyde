# Validation avec Zod

Zod remplit deux rôles essentiels : la validation de données à l'exécution et l'inférence de types TypeScript (plus besoin de rédiger les interfaces manuellement).

1. Schémas et Inférence de types

Le schéma définit la structure de tes données. Grâce à z.infer, TypeScript génère automatiquement le type correspondant, garantissant une synchronisation parfaite.

```TypeScript
// apps/frontend/src/features/auth/schemas.ts
export const loginSchema = z.object({
identifier: z.string().min(1, "Pseudo ou mail requis"),
password: z.string().min(8, "8 caractères minimum"),
});

// Génération du type automatique
export type LoginValues = z.infer<typeof loginSchema>;
```

2. Validation avancée avec .refine

Pour comparer plusieurs champs (ex: confirmation de mot de passe), utilisez .refine.

```TypeScript
const signUpSchema = z.object({
password: z.string().min(8),
passwordConfirm: z.string(),
})
.refine((data) => data.password === data.passwordConfirm, {
message: "Les mots de passe ne correspondent pas",
path: ["passwordConfirm"],
});
```

3. Intégration React Hook Form

Le zodResolver sert de pont entre tes schémas et tes formulaires.

```TypeScript
const { register, handleSubmit, formState: { errors } } = useForm<LoginValues>({
resolver: zodResolver(loginSchema),
});

    Succès : handleSubmit exécute ton code.

    Échec : L'objet errors est automatiquement rempli avec les messages du schéma.
```
