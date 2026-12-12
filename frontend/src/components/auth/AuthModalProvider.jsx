import { useCallback, useState } from "react";

import { authService } from "../../services/auth.service";
import AuthModal from "./AuthModal";
import AuthModalContext from "./AuthModalContext.js";

export default function AuthModalProvider({ children }) {
  const [mode, setMode] = useState(null);

  const openAuthModal = useCallback((nextMode) => {
    setMode(nextMode === "register" ? "register" : "login");
  }, []);

  const closeAuthModal = useCallback(() => {
    setMode(null);
  }, []);

  return (
    <AuthModalContext.Provider value={{ openAuthModal }}>
      {children}
      {mode && (
        <AuthModal
          initialMode={mode}
          onClose={closeAuthModal}
          onLogin={authService.login}
          onRegister={authService.register}
        />
      )}
    </AuthModalContext.Provider>
  );
}

