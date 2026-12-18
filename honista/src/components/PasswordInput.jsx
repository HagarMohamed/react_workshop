import { forwardRef, useState } from "react";
import { Input } from "@heroui/react";
import { Lock, Eye, EyeOff } from "lucide-react";


const PasswordInput = forwardRef(function PasswordInput(
  { placeholder = "Password", isInvalid, errorMessage, ...props },
  ref
) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Input
      ref={ref}
      {...props}
      type={showPassword ? "text" : "password"}
      placeholder={placeholder}
      variant="bordered"
      size="sm"
      startContent={<Lock size={16} className="text-slate-400" />}
      endContent={
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          aria-label="Toggle password visibility"
        >
          {showPassword ? (
            <EyeOff size={16} className="text-slate-400" />
          ) : (
            <Eye size={16} className="text-slate-400" />
          )}
        </button>
      }
    />
  );
})

export default PasswordInput;
