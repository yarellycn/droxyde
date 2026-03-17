import SignUpForm from "../../features/auth/SignUpForm";
import {useTranslations} from "next-intl";  


export default function RegisterPage() {
  const t = useTranslations("register");
  return (
    <div className="min-h-screen flex flex-col align-middle justify-center">
      <h1 className="text-white text-center text-7xl font-semibold mt-4">
       {t("title")}
      </h1>
      <h2 className="text-center text-2xl text-(--text-color-dark)">
        {t("subtitle")}
      </h2>
      <div className="flex justify-center content-center">
        <SignUpForm />
      </div>
    </div>
  );
}
