import { Button, Checkbox, Input, Link } from "@heroui/react";
import { User } from "lucide-react";
import { useNavigate } from "react-router-dom";

import AuthLayout from "../components/AuthLayout.jsx";
import PasswordInput from "../components/PasswordInput.jsx";
import SocialLoginButtons from "../components/SocialLoginButtons.jsx";

function LoginPage() {
  const navigate = useNavigate();

  const handleLogin = (event) => {
    event.preventDefault();
    // No real login yet, just go to the home page
    navigate("/home");
  };

  return (
    <AuthLayout
      image="https://picsum.photos/seed/hat-mountain/900/1000"
      imageTitle="Connect. Share. Explore."
      imageText="Be part of a bigger community"
    >
      <div>
        <h1 className="text-xl font-semibold text-slate-800">Welcome Back</h1>
        <p className="text-sm text-slate-500">Sign in to your Honista account</p>
      </div>

      <form onSubmit={handleLogin} className="flex flex-col gap-3">
        <Input
          placeholder="Username or Email"
          variant="bordered"
          size="sm"
          startContent={<User size={16} className="text-slate-400" />}
        />
        <PasswordInput />

        <div className="flex items-center justify-between">
          <Checkbox size="sm">Remember me</Checkbox>
          <Link href="#" size="sm">
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          className="bg-gradient-to-r from-indigo-500 to-sky-400 font-medium text-white"
        >
          Log In
        </Button>
      </form>

      <SocialLoginButtons />

      <p className="text-center text-xs text-slate-500">
        Don&apos;t have an account?{" "}
        <Link href="/signup" size="sm">
          Create Account
        </Link>
      </p>
    </AuthLayout>
  );
}

export default LoginPage;
