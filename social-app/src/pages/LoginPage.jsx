import { Button, Checkbox, Input, Link } from "@heroui/react";
import { Mail, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

import AuthLayout from "../components/AuthLayout.jsx";
import PasswordInput from "../components/PasswordInput.jsx";
import SocialLoginButtons from "../components/SocialLoginButtons.jsx";
import { useState } from "react";
import { loginUser } from "../data/authService.js";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../schema/loginSchema.js";
import { useAuth } from "../context/AuthContext.jsx";

function LoginPage() {

  const { login } = useAuth();
  const navigate = useNavigate();
   const [apiError, setApiError] = useState("");
  const [isLoading, setIsLoading] = useState(false);


  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
  });



  const onSubmit = async (formData) => {
    setApiError("");
    setIsLoading(true);

    try {
      const response = await loginUser(formData);

      if (response.success) {
        login(response.data?.token, response.data?.user)
        navigate("/home");
      } else {
        setApiError(response.message || "Invalid email or password");
      }
    } catch (err) {
      setApiError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Invalid email or password"
      );
    } finally {
      setIsLoading(false);
    }
  };

 

  return (
    <AuthLayout
      image="https://picsum.photos/seed/hat-mountain/900/1000"
      imageTitle="Connect. Share. Explore."
      imageText="Be part of a bigger community"
    >
      <div>
        <h1 className="text-xl font-semibold text-slate-800">Log In</h1>
        <p className="text-sm text-slate-500">
          Enter your credentials to access your account
        </p>
      </div>

      {apiError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-2.5 text-xs text-red-600">
          {apiError}
        </div>
      )}


      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
        <Input
          type="email"
          placeholder="Email Address"
          variant="bordered"
          size="sm"
          startContent={<Mail size={16} className="text-slate-400" />}
          isInvalid={!!errors.email}
          errorMessage={errors.email?.message}
          {...register("email")}
        />
        <PasswordInput
          placeholder="Password"
          isInvalid={!!errors.password}
          errorMessage={errors.password?.message}
          {...register("password")}
        />


        <div className="flex items-center justify-between">
          <Checkbox size="sm">Remember me</Checkbox>
          <Link href="#" size="sm">
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          isLoading={isLoading}
          className="bg-gradient-to-r from-indigo-500 to-sky-400 font-medium text-white"
        >
          Log In
        </Button>
      </form>

      <SocialLoginButtons />

      <p className="text-center text-xs text-slate-500">
        Don&apos;t have an account?{" "}
        <Link href="/signup" size="sm">
          Sign Up
        </Link>
      </p>
    </AuthLayout>
  );
}

export default LoginPage;
