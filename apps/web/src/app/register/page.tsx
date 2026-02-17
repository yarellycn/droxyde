import SignUpForm from "../../features/auth/SignUpForm";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex flex-col align-middle justify-center">
      <h1 className="text-white text-center text-7xl font-semibold mt-4">
        Viens discuter
      </h1>
      <h2 className="text-center text-2xl text-(--text-color-dark)">
        Échange avec des personnes qui partagent tes centres d&apos;intérêt.
      </h2>
      <div className="flex justify-center content-center">
        <SignUpForm />
      </div>
    </div>
  );
}
