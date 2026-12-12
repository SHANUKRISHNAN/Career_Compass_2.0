import { useEffect, useRef } from "react";
import { Compass, X } from "lucide-react";

import AuthForm from "./AuthForm";

export default function AuthModal({
  initialMode = "login",
  onClose,
  onLogin,
  onRegister,
  onSuccess,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;

    if (!dialog.open) {
      dialog.showModal();
    }

    document.body.style.overflow = "hidden";

    return () => {
      if (dialog.open) {
        dialog.close();
      }

      document.body.style.overflow = previousOverflow;

      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus();
      }
    };
  }, []);

  function handleBackdropClick(event) {
    if (event.target !== event.currentTarget) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();

    const outside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (outside) {
      onClose();
    }
  }

  function handleCancel(event) {
    event.preventDefault();
    onClose();
  }

  function handleSuccess(result, mode) {
    onSuccess?.(result, mode);
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="CareerCompass authentication"
      onClick={handleBackdropClick}
      onCancel={handleCancel}
      className="
        auth-modal fixed inset-0 m-auto
        max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg
        overflow-y-auto rounded-3xl border-0
        bg-white p-0 text-slate-900 shadow-2xl
      "
    >
      <div className="relative p-6 sm:p-10">
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close authentication dialog"
          className="
            absolute top-4 right-4 rounded-full
            p-2 text-slate-500 transition
            hover:bg-slate-100 hover:text-slate-900
            focus-visible:outline-2
            focus-visible:outline-primary
          "
        >
          <X size={22} aria-hidden="true" />
        </button>

        {/* Branding */}
        <div className="mb-8 flex items-center gap-3">
          <div className="rounded-xl bg-primary p-2.5 text-white">
            <Compass size={25} aria-hidden="true" />
          </div>

          <span className="text-xl font-bold tracking-tight">
            Career
            <span className="text-primary">
              Compass
            </span>
          </span>
        </div>

        {/* Existing reusable authentication form */}
        <AuthForm
          initialMode={initialMode}
          onLogin={onLogin}
          onRegister={onRegister}
          onSuccess={handleSuccess}
        />
      </div>
    </dialog>
  );
}