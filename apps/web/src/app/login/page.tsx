import LoginForm from "@/features/auth/LoginForm";
const t = useTranslations("login");

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col align-middle justify-center">
      <h1 className="text-white text-center text-7xl font-semibold mt-4">
        Connexion
      </h1>
      <h2 className="text-center text-2xl text-(--text-color-dark)">
        Connecte-toi pour retrouver ta communauté.
      </h2>
      <div className="flex justify-center content-center">
        <LoginForm />
      </div>
    </div>
  );
}
