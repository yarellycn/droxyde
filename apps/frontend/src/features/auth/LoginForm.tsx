"use client";

import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { authClient } from "../../lib/auth-client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginValues } from "./schemas";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import {useTranslations} from "next-intl";

const LoginForm = () => {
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
  });

  const validateEmail = (email: string) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      );
  };

  const onSubmit = async (values: LoginValues) => {
    setServerError(null);
    const { identifier, password } = values;
    const isEmail = !!validateEmail(identifier);

    const { data, error } = isEmail 
      ? await authClient.signIn.email({
          email: identifier,
          password,
          callbackURL: "/dashboard",
        })
      : await authClient.signIn.username({
          username: identifier,
          password,
          callbackURL: "/dashboard",
        });

    if (error) {
      setServerError(error.message || t("error"));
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
        label={t("identifier")}
        placeholder={t("identifierPlaceholder")}
        error={errors.identifier?.message}
        {...register("identifier")}
      />
      
      <Input
        label={t("password")}
        type={showPassword ? "text" : "password"}
        placeholder={t("passwordPlaceholder")}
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

      {serverError && (
        <p className="text-red-500 text-sm w-full pl-5">{serverError}</p>
      )}

      <Button type="submit" loading={isSubmitting}>
        {t("login")}
      </Button>
      
      <p className="flex gap-1.5 text-lg">
       {t("loginSubtitle")}
        <Link href="/register" className="font-semibold underline">
          {t("login")}
        </Link>
      </p>
    </form>
  );
};

export default LoginForm;
