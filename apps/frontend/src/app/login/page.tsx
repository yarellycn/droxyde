"use client";

import { authClient } from "@/lib/auth-client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, LogIn, Sword } from "lucide-react";
import { loginSchema, LoginValues } from "@/lib/schemas";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { inter, rajdhani } from "../font";

const validateEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.toLowerCase());

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const t = useTranslations("loginForm");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
  });

  const onSubmit = async (values: LoginValues) => {
    setServerError(null);
    const { identifier, password } = values;
    const isEmail = validateEmail(identifier);

    const { data, error } = isEmail
      ? await authClient.signIn.email({
          email: identifier,
          password,
          callbackURL: "/",
        })
      : await authClient.signIn.username({
          username: identifier,
          password,
          callbackURL: "/",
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
      {/* ── Left panel ── */}
      <div className="flex relative items-center justify-center w-full h-full">
        <div className="flex flex-col">
          <div className="flex flex-col items-center justify-center bg-[#895af626] rounded-2xl w-20 h-20 mb-6 mx-auto border border-[#895af673] [box-shadow:0_0_12px_hsl(262_90%_65%/.12),inset_0_0_12px_hsl(262_90%_65%/.04)]">
            <Sword size={40} color="#895af6" className="rotate-270" />
          </div>
          <div className="relative flex flex-col items-center">
            <div className="absolute right-10 bottom-0 w-70 h-70 bg-[#895af61a] rounded-full blur-3xl" />
            <div className="absolute left-10 bottom-8 w-70 h-70 bg-[#0ddff21a] rounded-full blur-3xl" />
            <h1
              className={`${rajdhani.className} flex flex-col items-center tracking-widest uppercase font-bold text-5xl m-0 mb-3`}
            >
              <span className="text-[#f2f5f8]">Bon retour sur</span>
              <span className="text-[#895af6]">Droxyde</span>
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
        <div className="absolute top-8 left-8 w-12 h-12 border-t-2 border-l-2 border-[#0ddff280]" />
        <div className="absolute top-8 right-8 w-12 h-12 border-t-2 border-r-2 border-[#0ddff280]" />
        <div className="absolute bottom-8 left-8 w-12 h-12 border-b-2 border-l-2 border-[#0ddff280]" />
        <div className="absolute bottom-8 right-8 w-12 h-12 border-b-2 border-r-2 border-[#0ddff280]" />
      </div>

      <div className="flex flex-col w-full p-8 bg-[#1b1e2d]">
        <div className="flex items-center w-full justify-between mb-4">
          <h1
            className={`${rajdhani.className} text-[#f2f5f8] tracking-wider uppercase font-bold text-4xl m-0`}
          >
            Connexion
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
              Pseudo ou email
            </label>
            <input
              type="text"
              placeholder="Votre pseudo ou email"
              className={`${inter.className} bg-[#262b40] text-[#f2f5f8] text-sm py-2.75 px-4 mt-1 border border-[#353a50] rounded-xl w-full outline-none focus:border-[#895af699]`}
              {...register("identifier")}
            />
            {errors.identifier && (
              <p className="text-red-400 text-xs mt-1 pl-1">
                {errors.identifier.message}
              </p>
            )}
          </div>

          <div>
            <label
              className={`${inter.className} text-[#8a94a8] tracking-wider uppercase font-semibold text-xs`}
            >
              Mot de passe
            </label>
            <div className="relative mt-1">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••"
                className={`${inter.className} bg-[#262b40] text-[#f2f5f8] text-sm py-2.75 px-4 pr-11 border border-[#353a50] rounded-xl w-full outline-none focus:border-[#895af699]`}
                {...register("password")}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8a94a8] hover:text-[#895af6] transition-colors cursor-pointer"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-400 text-xs mt-1 pl-1">
                {errors.password.message}
              </p>
            )}
            {serverError && (
              <p className="text-red-500 text-sm w-full mt-1 m-0">
                {serverError}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`${rajdhani.className} mt-2 flex items-center justify-center gap-2 cursor-pointer text-[#1b1e2d] text-lg py-3 rounded-xl uppercase font-bold tracking-widest bg-[#895af6] [box-shadow:0_0_18px_hsl(262_90%_65%/.5),0_0_36px_hsl(262_90%_65%/.25)] disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <LogIn size={20} color="#1b1e2d" />
            {isSubmitting ? "Connexion..." : "Se connecter"}
          </button>

          <p className="text-[#8a94a8] text-sm text-center">
            Pas encore de compte ?{" "}
            <button
              type="button"
              onClick={() => router.push("/register")}
              className={`${inter.className} text-[#0ddff2] font-semibold cursor-pointer`}
            >
              Créer un compte
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
