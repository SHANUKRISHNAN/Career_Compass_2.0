import { useSearchParams } from "react-router-dom";

import AuthLayout from "../components/layout/AuthLayout";
import AuthForm from "../components/auth/AuthForm";
import { authService } from "../services/auth.service";

export default function Auth() {
  const [searchParams, setSearchParams] = useSearchParams();

  const mode =
    searchParams.get("mode") === "register"
      ? "register"
      : "login";

  function handleModeChange(nextMode) {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous);

        next.set("mode", nextMode);

        return next;
      },
      { replace: true }
    );
  }

  return (
    <AuthLayout>
      <AuthForm
        initialMode={mode}
        onLogin={authService.login}
        onRegister={authService.register}
        onModeChange={handleModeChange}
      />
    </AuthLayout>
  );
}