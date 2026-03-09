"use client";

import Link from "next/link";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import PasswordStrengthBar from "react-password-strength-bar";
import { authClient } from "@/lib/auth-client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, SignUpValues } from "./schemas";
import { Eye, EyeOff } from "lucide-react";

const getIdentifier = () => {
  const random = Math.floor(Math.random() * 10000);
  return random.toString().padStart(4, "0");
};

const SignUpForm = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
  });

  // Observateur pour la barre de force du mot de passe
  const password = useWatch({
    control,
    name: "password",
    defaultValue: "",
  });

  const onSubmit = async (values: SignUpValues) => {
    setServerError(null);
    const { username, email, password } = values;

    const { data, error } = await authClient.signUp.email({
      email,
      password,
      name: username,
      username,
      userIdentifier: `${username}#${getIdentifier()}`,
    });

    if (error) {
      setServerError(error.message || "Erreur lors de l'inscription");
      return;
    }

    if (data) {
      router.push("/dashboard");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col items-center w-145 max-w-[40vw] bg-(--container-background) rounded-3xl p-12 m-11 gap-4 text-(--text-color-light)"
    >
      <Input
        label="Nom d'utilisateur"
        placeholder="Ex: SkyGamer, Lina_Art, Max42"
        error={errors.username?.message}
        {...register("username")}
      />

      <Input
        label="Adresse email"
        type="email"
        placeholder="exemple@email.com"
        error={errors.email?.message}
        {...register("email")}
      />

      <div className="w-full flex flex-col gap-1">
        <Input
          label="Mot de passe"
          type={showPassword ? "text" : "password"}
          placeholder="8 caractères minimum"
          error={errors.password?.message}
          rightElement={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="p-1 hover:bg-white/10 rounded-full transition-colors cursor-pointer text-(--text-color-light)"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          }
          {...register("password")}
        />
        <div className="pt-2">
          <PasswordStrengthBar
            password={password}
            minLength={8}
            scoreWords={["Très faible", "Faible", "Moyen", "Fort", "Très fort"]}
            shortScoreWord="Mot de passe bidon..."
          />
        </div>
      </div>

      <Input
        label="Confirmer mot de passe"
        type="password"
        placeholder="Rentre à nouveau ton mot de passe"
        error={errors.passwordConfirm?.message}
        {...register("passwordConfirm")}
      />

      {serverError && (
        <p className="text-red-500 text-sm w-full pl-5">{serverError}</p>
      )}

      <Button type="submit" loading={isSubmitting}>
        S&apos;inscrire
      </Button>

      <p className="text-lg">
        Vous avez déjà un compte ?{" "}
        <Link href="/login" className="font-semibold hover:underline">
          Se connecter
        </Link>
      </p>
    </form>
  );
};

export default SignUpForm;
