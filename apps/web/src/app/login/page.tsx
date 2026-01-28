import SignUpForm from "../component/SignUpForm";

export default function LoginPage() {
  return (
    <div>
      <h1 className="text-white text-center text-6xl font-semibold mt-4">
        Viens discuter
      </h1>
      <h2 className="text-center text-md">
        Échange avec des personnes qui partagent tes centres d&apos;intérêt.
      </h2>
      <SignUpForm />
    </div>
  );
}
