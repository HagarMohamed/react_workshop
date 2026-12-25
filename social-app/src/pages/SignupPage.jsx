import { useState } from "react";
import { Button, Input, Link, Select, SelectItem } from "@heroui/react";
import { User, AtSign, Mail, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { signupSchema } from "../schema/authSchema.js";
import { signupUser } from "../data/authService.js";
import AuthLayout from "../components/AuthLayout.jsx";
import PasswordInput from "../components/PasswordInput.jsx";
import SocialLoginButtons from "../components/SocialLoginButtons.jsx";

const textFields = [
  { name: "name", placeholder: "Full Name", Icon: User, type: "text" },
  { name: "username", placeholder: "Username", Icon: AtSign, type: "text" },
  { name: "email", placeholder: "Email Address", Icon: Mail, type: "email" },
  { name: "dateOfBirth", placeholder: "Date of Birth", Icon: Calendar, type: "date" },
];

function SignupPage() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signupSchema),
    mode: "onTouched",
  });

  const onSubmit = async (formData) => {
    console.log("on submit")
    setApiError("");
    setIsLoading(true);

    try {
      const response = await signupUser(formData);
      console.log("Account created:", response);
      if(response.success){
        navigate("/login");

      }else{
        setApiError(response.message || "Error Occured")
      }
      
    } catch (err) {
      setApiError(
        err.response?.data?.message || "Error Occured"
      );
    } finally {
      setIsLoading(false);
    }
  };

   const onInvalid = (validationErrors) => {
    console.log("Validation failed:", validationErrors);
  };



  return (
    <AuthLayout
      image="https://picsum.photos/seed/italy-coast/900/1000"
      imageTitle="Join Honista"
      imageText="Share your moments with the world"
    >
      <div>
        <h1 className="text-xl font-semibold text-slate-800">Create Account</h1>
        <p className="text-sm text-slate-500">It&apos;s quick and easy!</p>
      </div>

      {apiError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-2.5 text-xs text-red-600">
          {apiError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit, onInvalid)} className="flex flex-col gap-3">
        {textFields.map(({ name, placeholder, Icon, type }) => (
          <Input
            key={name}
            type={type}
            placeholder={placeholder}
            variant="bordered"
            size="sm"
            startContent={<Icon size={16} className="text-slate-400" />}
            isInvalid={!!errors[name]}
            errorMessage={errors[name]?.message}
            {...register(name)}
          />
        ))}

        <Controller
          name="gender"
          control={control}
          render={({ field }) => (
            <Select
              placeholder="Select Gender"
              variant="bordered"
              size="sm"
              selectedKeys={field.value ? [field.value] : []}
              onSelectionChange={(keys) => field.onChange(Array.from(keys)[0])}
              isInvalid={!!errors.gender}
              errorMessage={errors.gender?.message}
            >
              <SelectItem key="male">Male</SelectItem>
              <SelectItem key="female">Female</SelectItem>
            </Select>
          )}
        />

        <PasswordInput
          placeholder="Password"
          isInvalid={!!errors.password}
          errorMessage={errors.password?.message}
          {...register("password")}
        />

        <PasswordInput
          placeholder="Confirm Password"
          isInvalid={!!errors.rePassword}
          errorMessage={errors.rePassword?.message}
          {...register("rePassword")}
        />

        <Button
          type="submit"
          isLoading={isLoading}
          className="bg-gradient-to-r from-indigo-500 to-sky-400 font-medium text-white"
        >
          Sign Up
        </Button>
      </form>

      <SocialLoginButtons />

      <p className="text-center text-xs text-slate-500">
        Already have an account?{" "}
        <Link href="/login" size="sm">
          Log In
        </Link>
      </p>
    </AuthLayout>
  );
}

export default SignupPage;
