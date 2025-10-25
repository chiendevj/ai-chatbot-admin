import { useState } from "react";
import ButtonCustom from "../../components/common/button-custom";
import { InputCustom } from "../../components/common";
import { useAuth } from "../../hooks/auth/use-auth";
import { validateValue } from "../../utils/validation";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailTouched, setEmailTouched] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);

  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const { login } = useAuth();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setEmailTouched(true);
    setPasswordTouched(true);

    let hasError = false;
    if (!email.trim()) {
      setEmailError("Email is required");
      hasError = true;
    } else if (validateValue(email.trim(), "email") !== null) {
      setEmailError("Enter a valid email address");
      hasError = true;
    } else {
      setEmailError(null);
    }

    if (!password.trim()) {
      setPasswordError("Password is required");
      hasError = true;
    } else if (validateValue(password.trim(), "password") !== null) {
      setPasswordError("Enter a valid password");
      hasError = true;
    } else {
      setPasswordError(null);
    }
    if (hasError) {
      return;
    }

    try {
      await login({
        email,
        password,
      });
    } catch (err: any) {
      setPasswordError("Invalid email or password");
    }
  }

  return (
    <form method="POST" onSubmit={handleSubmit} className="space-y-4">
      <InputCustom
        type="email"
        labelIn="Email address"
        value={email}
        onChange={(e) => {
          const val = e.target.value;
          setEmail(val);
          if (emailError === "Email is required" && val.trim() !== "") {
            setEmailError(null);
          } else if (
            emailError &&
            validateValue(val.trim(), "email") === null
          ) {
            setEmailError(null);
          }
        }}
        onBlur={() => setEmailTouched(true)}
        error={(emailTouched ? emailError : null) ?? undefined}
      />
      <InputCustom
        type="password"
        labelIn="Password"
        value={password}
        onChange={(e) => {
          const val = e.target.value;
          setPassword(val);
          if (passwordError === "Password is required" && val.trim() !== "") {
            setPasswordError(null);
          } else if (
            passwordError &&
            validateValue(val.trim(), "password") === null
          ) {
            setPasswordError(null);
          }
        }}
        error={(passwordTouched ? passwordError : null) ?? undefined}
      />
      <ButtonCustom
        onClick={handleSubmit}
        label="Continue"
        variant="pill"
        size="lg"
        color="black"
      />
    </form>
  );
}
