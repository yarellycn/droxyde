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
import { Eye, EyeOff, Shield, Sword, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { inter, rajdhani } from "../font";

const getIdentifier = () => {
  const random = Math.floor(Math.random() * 10000);
  return random.toString().padStart(4, "0");
};

const SignUpForm = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const t = useTranslations("registerForm");
  const wordLists: string[] = t("scoreWords").split(",");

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
      setServerError(error.message || t("error"));
      return;
    }

    if (data) {
      router.push("/");
    }
  };

  return (
    <div className="flex-1 flex h-screen bg-[#1b1e2d] bg-[linear-gradient(rgba(99,102,241,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.05)_1px,transparent_1px)] bg-size-[28px_28px]">
      <div className="flex items-center justify-center w-full h-full ">
        <div className="flex flex-col">
          <div className="flex flex-col items-center justify-center bg-[#0ddff226] rounded-2xl w-20 h-20 mb-6 mx-auto border border-[#0ddff273] [box-shadow:0_0_12px_hsl(185_90%_50%/.12),inset_0_0_12px_hsl(185_90%_50%/.04)]">
            <Sword size={40} color="#0ddff2" className="rotate-270" />
          </div>
          <div className="relative flex flex-col items-center">
            <div className="absolute right-10 bottom-0 w-70 h-70 bg-[#0ddff21a] rounded-full blur-3xl"></div>
            <div className="absolute left-10 bottom-8 w-70 h-70 bg-[#895af61a] rounded-full blur-3xl"></div>
            <h1
              className={`${rajdhani.className} flex flex-col tracking-widest uppercase font-bold text-5xl m-0 mb-3`}
            >
              <span className="text-[#f2f5f8]">Rejoins</span>
              <span className="text-[#0ddff2]">Droxyde</span>
            </h1>
            <p
              className={`${inter.className} text-[#8a94a8] text-sm leading-relaxed max-w-xs m-0 mx-auto`}
            >
              La plateforme gaming qui réunit les meilleurs
            </p>
            <p
              className={`${inter.className} text-[#8a94a8] text-sm leading-relaxed max-w-xs m-0 mx-auto`}
            >
              joueurs. Crée des serveurs, discute, joue.
            </p>
          </div>
        </div>
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col w-full p-8 bg-[#1b1e2d]"
      >
        <p
          className={`${inter.className} text-[#0ddff2] tracking-widest uppercase font-semibold text-xs m-0 mb-2`}
        >
          Nouveau compte
        </p>

        <div className="flex items-center justify-between mb-6">
          <h1
            className={`${rajdhani.className} text-[#f2f5f8] tracking-wider uppercase font-bold text-4xl m-0`}
          >
            Créer ton profil
          </h1>
          <p className="text-[#8a94a8] text-sm mr-8">
            Déjà un compte ?{" "}
            <span className={`${inter.className} text-[#895af6] font-semibold`}>
              Se connecter
            </span>
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <label
              className={`${inter.className} text-[#8a94a8] tracking-wider uppercase font-semibold text-xs`}
            >
              Nom d&apos;utilisateur
            </label>
            <input
              type="text"
              placeholder="Votre pseudo"
              className={`${inter.className} bg-[#262b40] text-[#f2f5f8] text-sm py-2.75 px-4 mt-1 border border-[#353a50] rounded-xl w-full outline-none focus:border-[#0ddff299]`}
              {...register("username")}
            />
          </div>

          <div>
            <label
              className={`${inter.className} text-[#8a94a8] tracking-wider uppercase font-semibold text-xs`}
            >
              Adresse email
            </label>
            <input
              type="email"
              placeholder="email@exemple.com"
              className={`${inter.className} bg-[#262b40] text-[#f2f5f8] text-sm py-2.75 px-4 mt-1 border border-[#353a50] rounded-xl w-full outline-none focus:border-[#0ddff299]`}
              {...register("email")}
            />
          </div>

          <div>
            <label
              className={`${inter.className} text-[#8a94a8] tracking-wider uppercase font-semibold text-xs`}
            >
              Mot de passe
            </label>
            <input
              type="password"
              placeholder="•••••••••••"
              className={`${inter.className} bg-[#262b40] text-[#f2f5f8] text-sm py-2.75 px-4 mt-1 border border-[#353a50] rounded-xl w-full outline-none focus:border-[#0ddff299]`}
              {...register("password")}
            />
          </div>

          <div>
            <label
              className={`${inter.className} text-[#8a94a8] tracking-wider uppercase font-semibold text-xs`}
            >
              Confimation mot de passe
            </label>
            <input
              type="password"
              placeholder="•••••••••••"
              className={`${inter.className} bg-[#262b40] text-[#f2f5f8] text-sm py-2.75 px-4 mt-1 border border-[#353a50] rounded-xl w-full outline-none focus:border-[#0ddff299]`}
              {...register("passwordConfirm")}
            />
          </div>

          <div className="flex gap-3 items-center py-3 px-4 border border-[#0ddff233] rounded-xl ">
            <Shield size={16} color="#0ddff2" />
            <p className={`${inter.className} text-[#8a94a8] text-xs m-0`}>
              Un tag unique{" "}
              <span className="text-[#0ddff2] font-bold">#XXXX</span> sera
              généré automatiquement
            </p>
          </div>

          <button
            className={`${rajdhani.className} flex items-center justify-center gap-2 text-[#1b1e2d] text-lg py-3 rounded-xl uppercase font-bold tracking-widest bg-[#0ddff2] [box-shadow:0_0_18px_hsl(var(--neon-cyan)/.5),0_0_36px_hsl(var(--neon-cyan)/.25)]`}
          >
            <Zap size={20} color="#1b1e2d" />
            Creer le compte
          </button>
        </div>
      </form>
    </div>
  );
};

export default SignUpForm;
