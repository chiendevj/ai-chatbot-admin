import LoginForm from "../components/auth/login-form";
import Logo from "../assets/images/logo.svg";
import { useEffect } from "react";
function LoginPage() {
  useEffect(() => {
    document.title = "Login - TCOM";
  }, []);
  return (
    <div className="w-full max-w-sm ">
      <img src={Logo} alt="Logo" className="w-50 h-20 mx-auto my-2" />
      <div className="rounded-xl p-8 space-y-6 bg-white shadow-md border border-gray-200">
        <h1 className="text-center text-2xl font-sans text-gray-800">
          Administrator
        </h1>
        <LoginForm />
      </div>
    </div>
  );
}

export default LoginPage;
