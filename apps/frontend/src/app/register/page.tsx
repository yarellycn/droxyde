"use client";

import { authClient } from "@/lib/auth-client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Shield, Sword, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { inter, rajdhani } from "../font";
import { signUpSchema, SignUpValues } from "@/lib/schemas";

const generateIdentifier = (): string =>
  Math.floor(Math.random() * 10000)
    .toString()
    .padStart(4, "0");

export default function RegisterPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const t = useTranslations("registerForm");

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    mode: "all",
  });

  const onSubmit = async (values: SignUpValues) => {
    setServerError(null);
    const { username, email, password } = values;

    const { data, error } = await authClient.signUp.email({
      email,
      password,
      name: username,
      username,
      userIdentifier: `${username}#${generateIdentifier()}`,
    });

    if (error) {
      setServerError(error.message ?? t("error"));
      return;
    }

    if (data) {
      router.push("/");
    }
  };

  return (
    <div className="flex-1 flex h-screen bg-[#1b1e2d] bg-[linear-gradient(rgba(99,102,241,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.05)_1px,transparent_1px)] bg-size-[28px_28px]">
      <div className="flex relative items-center justify-center w-full h-full">
        <div className="flex flex-col">
          <div className="flex flex-col items-center justify-center bg-[#0ddff226] rounded-2xl w-20 h-20 mb-6 mx-auto border border-[#0ddff273] [box-shadow:0_0_12px_hsl(185_90%_50%/.12),inset_0_0_12px_hsl(185_90%_50%/.04)]">
            <Sword size={40} color="#0ddff2" className="rotate-270" />
          </div>
          <div className="relative flex flex-col items-center">
            <div className="absolute right-10 bottom-0 w-70 h-70 bg-[#0ddff21a] rounded-full blur-3xl" />
            <div className="absolute left-10 bottom-8 w-70 h-70 bg-[#895af61a] rounded-full blur-3xl" />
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
        <div className="absolute top-8 left-8 w-12 h-12 border-t-2 border-l-2 border-[#895af680]"></div>
        <div className="absolute top-8 right-8 w-12 h-12 border-t-2 border-r-2 border-[#895af680]"></div>
        <div className="absolute bottom-8 left-8 w-12 h-12 border-b-2 border-l-2 border-[#895af680]"></div>
        <div className="absolute bottom-8 right-8 w-12 h-12 border-b-2 border-r-2 border-[#895af680]"></div>
      </div>

      <div className="flex flex-col w-full pl-8 pr-8 pb-8 pt-4 bg-[#1b1e2d]">
        <div className="flex items-center w-full justify-between mb-4">
          <h1
            className={`${rajdhani.className} text-[#f2f5f8] tracking-wider uppercase font-bold text-4xl m-0`}
          >
            Créer ton profil
          </h1>
        </div>

        <form
          className="flex flex-col gap-2.5"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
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
            {errors.username && (
              <p className="text-red-400 text-xs mt-1 pl-1">
                {errors.username.message}
              </p>
            )}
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
            {errors.email && (
              <p className="text-red-400 text-xs mt-1 pl-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              className={`${inter.className} text-[#8a94a8] tracking-wider uppercase font-semibold text-xs`}
            >
              Mot de passe
            </label>
            <input
              type="password"
              placeholder="••••••"
              className={`${inter.className} bg-[#262b40] text-[#f2f5f8] text-sm py-2.75 px-4 mt-1 border border-[#353a50] rounded-xl w-full outline-none focus:border-[#0ddff299]`}
              {...register("password", {
                onChange: () => trigger("passwordConfirm"), // 👈 revalide confirm à chaque frappe sur password
              })}
            />
            {errors.password && (
              <p className="text-red-400 text-xs m-0">
                {errors.password.message}
              </p>
            )}
          </div>

          <div>
            <label
              className={`${inter.className} text-[#8a94a8] tracking-wider uppercase font-semibold text-xs`}
            >
              Confirmation mot de passe
            </label>
            <input
              type="password"
              placeholder="••••••"
              className={`${inter.className} bg-[#262b40] text-[#f2f5f8] text-sm py-2.75 px-4 mt-1 border border-[#353a50] rounded-xl w-full outline-none focus:border-[#0ddff299]`}
              {...register("passwordConfirm")}
            />
            {errors.passwordConfirm && (
              <p className="text-red-400 text-xs m-0">
                {errors.passwordConfirm.message}
              </p>
            )}
            {serverError && (
              <p className="text-red-500 text-sm w-full m-0">{serverError}</p>
            )}
          </div>

          <div className="flex gap-3 items-center py-3 px-4 border border-[#0ddff233] rounded-xl">
            <Shield size={16} color="#0ddff2" />
            <p className={`${inter.className} text-[#8a94a8] text-xs m-0`}>
              Un tag unique{" "}
              <span className="text-[#0ddff2] font-bold">#XXXX</span> sera
              généré automatiquement
            </p>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`${rajdhani.className} flex items-center justify-center gap-2 cursor-pointer text-[#1b1e2d] text-lg py-3 rounded-xl uppercase font-bold tracking-widest bg-[#0ddff2] [box-shadow:0_0_18px_hsl(var(--neon-cyan)/.5),0_0_36px_hsl(var(--neon-cyan)/.25)] disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <Zap size={20} color="#1b1e2d" />
            {isSubmitting ? "Création..." : "Créer le compte"}
          </button>
          <p className="text-[#8a94a8] text-sm text-center">
            Déjà un compte ?{" "}
            <button
              type="button"
              onClick={() => router.push("/login")}
              className={`${inter.className} text-[#895af6] font-semibold cursor-pointer`}
            >
              Se connecter
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
