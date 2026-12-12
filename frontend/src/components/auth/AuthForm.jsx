import { useRef, useState } from "react";
import {
  ArrowRight,
  Mail,
  UserRound,
  LoaderCircle,
  CircleCheck,
  CircleAlert,
} from "lucide-react";

import FormField from "./FormField";
import PasswordField from "./PasswordField";
import { validateAuthForm } from "../../utils/authValidation";

const initialValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

/**
 * @param {{
 *   initialMode?: "login" | "register",
 *   onLogin?: (data: {
 *     email: string,
 *     password: string
 *   }) => Promise<unknown>,
 *   onRegister?: (data: {
 *     name: string,
 *     email: string,
 *     password: string,
 *     confirmPassword: string
 *   }) => Promise<unknown>,
 *   onSuccess?: (
 *     result: unknown,
 *     mode: "login" | "register"
 *   ) => void,
 *   onModeChange?: (mode: "login" | "register") => void
 * }} props
 */

export default function AuthForm({
  initialMode = "login",
  onLogin,
  onRegister,
  onSuccess,
  onModeChange,
}) {
  const [mode, setMode] = useState(
    initialMode === "register" ? "register" : "login"
  );

  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [submitError, setSubmitError] = useState("");

  const submittingRef = useRef(false);
  const formRef = useRef(null);
  const headingRef = useRef(null);

  const isRegister = mode === "register";

  function switchMode(nextMode) {
    if (submittingRef.current || nextMode === mode) {
      return;
    }

    setMode(nextMode);

    // Preserve email, but never carry passwords across views.
    setValues((previous) => ({
      ...initialValues,
      email: previous.email,
    }));

    setErrors({});
    setTouched({});
    setSuccess("");
    setSubmitError("");

    onModeChange?.(nextMode);
    headingRef.current?.focus();
  }

  function handleChange(event) {
    const { name, value } = event.target;

    const nextValues = {
      ...values,
      [name]: value,
    };

    setValues(nextValues);
    setSubmitError("");
    setSuccess("");

    const nextErrors = validateAuthForm(nextValues, mode);

    setErrors((previous) => {
      const updatedErrors = { ...previous };

      if (touched[name] || previous[name]) {
        updatedErrors[name] = nextErrors[name];
      }

      // Revalidate confirmation whenever the password changes.
      if (
        name === "password" &&
        (touched.confirmPassword || previous.confirmPassword)
      ) {
        updatedErrors.confirmPassword =
          nextErrors.confirmPassword;
      }

      return updatedErrors;
    });
  }

  function handleBlur(event) {
    const { name } = event.target;

    setTouched((previous) => ({
      ...previous,
      [name]: true,
    }));

    const nextErrors = validateAuthForm(values, mode);

    setErrors((previous) => ({
      ...previous,
      [name]: nextErrors[name],
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    // Prevent duplicate submissions before React rerenders.
    if (submittingRef.current) {
      return;
    }

    setSubmitError("");
    setSuccess("");

    const validationErrors = validateAuthForm(values, mode);

    setErrors(validationErrors);

    setTouched({
      name: isRegister,
      email: true,
      password: true,
      confirmPassword: isRegister,
    });

    const invalidFields = Object.keys(validationErrors);

    if (invalidFields.length > 0) {
      formRef.current?.elements
        .namedItem(invalidFields[0])
        ?.focus();

      return;
    }

    const submitHandler = isRegister ? onRegister : onLogin;

    if (typeof submitHandler !== "function") {
      setSubmitError(
        "Authentication is not configured. Please contact support."
      );

      return;
    }

    const payload = {
      ...(isRegister && { name: values.name.trim() }),
      email: values.email.trim().toLowerCase(),
      password: values.password,
      ...(isRegister && { confirmPassword: values.confirmPassword }),
    };

    submittingRef.current = true;
    setLoading(true);

    let result;

    try {
      result = await submitHandler(payload);

      setSuccess(
        isRegister
          ? "Registration successful."
          : "You have signed in successfully."
      );

      setValues((previous) => ({
        ...previous,
        password: "",
        confirmPassword: "",
      }));

      setErrors({});
      setTouched({});
    } catch (error) {
      setSubmitError(
        error instanceof Error && error.userMessage
          ? error.userMessage
          : "Unable to complete your request. Please try again."
      );

      return;
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }

    onSuccess?.(result, mode);
  }

  return (
    <div className="mx-auto w-full max-w-md">
      {/* Heading */}
      <div className="mb-8">
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="text-3xl font-bold tracking-tight text-heading outline-none sm:text-4xl"
        >
          {isRegister ? "Create your account" : "Welcome back"}
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-muted">
          {isRegister
            ? "Take the first step towards your future."
            : "Sign in to continue your CareerCompass journey."}
        </p>
      </div>

      {/* Mode switch */}
      <div
        role="group"
        aria-label="Authentication mode"
        className="mb-8 grid grid-cols-2 gap-1 rounded-xl bg-secondary p-1.5"
      >
        {["login", "register"].map((item) => (
          <button
            key={item}
            type="button"
            disabled={loading}
            aria-pressed={mode === item}
            onClick={() => switchMode(item)}
            className={`
              rounded-lg px-4 py-3 text-sm font-semibold
              transition focus-visible:outline-2
              focus-visible:outline-primary
              disabled:cursor-not-allowed
              ${
                mode === item
                  ? "bg-surface text-primary shadow-sm"
                  : "text-muted hover:text-heading"
              }
            `}
          >
            {item === "login" ? "Sign in" : "Register"}
          </button>
        ))}
      </div>

      {/* Submission error */}
      {submitError && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <CircleAlert
            size={19}
            aria-hidden="true"
            className="mt-0.5 shrink-0"
          />

          <p>{submitError}</p>
        </div>
      )}

      {/* Success notification */}
      <div role="status" aria-live="polite" aria-atomic="true">
        {success && (
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            <CircleCheck
              size={19}
              aria-hidden="true"
              className="mt-0.5 shrink-0"
            />

            <p>{success}</p>
          </div>
        )}
      </div>

      {/* Authentication form */}
      <form
        key={mode}
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        aria-label={isRegister ? "Registration form" : "Login form"}
        aria-busy={loading}
        className="space-y-5"
      >
        {isRegister && (
          <FormField
            label="Full name"
            name="name"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Enter your full name"
            autoComplete="name"
            icon={UserRound}
            error={errors.name}
            disabled={loading}
            maxLength={100}
          />
        )}

        <FormField
          label="Email address"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="you@example.com"
          autoComplete="email"
          icon={Mail}
          error={errors.email}
          disabled={loading}
          maxLength={254}
        />

        <PasswordField
          label="Password"
          name="password"
          value={values.password}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Enter your password"
          autoComplete={
            isRegister ? "new-password" : "current-password"
          }
          hint={
            isRegister
              ? "Use at least 8 characters. A longer password is better."
              : undefined
          }
          error={errors.password}
          disabled={loading}
        />

        {isRegister && (
          <PasswordField
            label="Confirm password"
            name="confirmPassword"
            value={values.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Re-enter your password"
            autoComplete="new-password"
            error={errors.confirmPassword}
            disabled={loading}
          />
        )}

        {/* Submit button */}
        <button
          type="submit"
          disabled={loading}
          className="
            flex w-full items-center justify-center gap-3
            rounded-xl bg-primary px-6 py-3.5 font-semibold
            text-white shadow-lg shadow-primary/20
            transition hover:bg-action-hover hover:text-heading
            focus-visible:outline-2 focus-visible:outline-offset-4
            focus-visible:outline-primary
            disabled:cursor-not-allowed disabled:opacity-60
          "
        >
          {loading ? (
            <>
              <LoaderCircle
                size={20}
                aria-hidden="true"
                className="motion-safe:animate-spin"
              />

              {isRegister ? "Creating account..." : "Signing in..."}
            </>
          ) : (
            <>
              {isRegister ? "Create account" : "Sign in"}
              <ArrowRight size={19} aria-hidden="true" />
            </>
          )}
        </button>
      </form>

      {/* Bottom mode switch */}
      <div className="mt-8 text-center text-sm text-muted">
        {isRegister
          ? "Already have an account?"
          : "Don't have an account?"}

        <button
          type="button"
          disabled={loading}
          onClick={() =>
            switchMode(isRegister ? "login" : "register")
          }
          className="
            ml-2 rounded-sm font-semibold text-primary
            hover:underline focus-visible:outline-2
            focus-visible:outline-primary disabled:opacity-50
          "
        >
          {isRegister ? "Sign in" : "Create an account"}
        </button>
      </div>
    </div>
  );
}