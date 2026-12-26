import { useState } from "react";
import {
  Button,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/react";
import { Eye, EyeOff, KeyRound, Lock } from "lucide-react";
import { changePassword } from "../data/authService.js";
import { useAuth } from "../context/AuthContext.jsx";

function ChangePasswordModal({ isOpen, onOpenChange }) {

    const {login, user} = useAuth();

  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (onClose) => {
    setError("");
    setSuccess("");
  console.log("onSubmit");
  
    if (!password || !newPassword || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("New password and confirm password do not match.");
      return;
    }

    try {
      setIsLoading(true);
      console.log("onSubmit11s");
      console.log("passssssssssssssss", password, newPassword);
      const res = await changePassword( password, newPassword );
      login(res.data?.token, user);
      

      setSuccess(res.message || "Password updated successfully! ✨");
      setPassword("");
      setNewPassword("");
      setConfirmPassword("");

      setTimeout(() => {
        setSuccess("");
        onClose();
      }, 1500);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to change password. Check your current password."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange} placement="center">
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex items-center gap-2 text-slate-800">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                <KeyRound size={18} />
              </div>
              <span>Change Password</span>
            </ModalHeader>

            <ModalBody className="gap-3">
              <Input
                size="sm"
                variant="bordered"
                label="Current Password"
                placeholder="Enter your current password"
                type={showOld ? "text" : "password"}
                value={password}
                onValueChange={setPassword}
                startContent={<Lock size={15} className="text-slate-400" />}
                endContent={
                  <button
                    type="button"
                    onClick={() => setShowOld(!showOld)}
                    className="text-slate-400 hover:text-slate-600"
                  >
                    {showOld ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                }
              />

              <Input
                size="sm"
                variant="bordered"
                label="New Password"
                placeholder="Enter new password"
                type={showNew ? "text" : "password"}
                value={newPassword}
                onValueChange={setNewPassword}
                startContent={<Lock size={15} className="text-slate-400" />}
                endContent={
                  <button
                    type="button"
                    onClick={() => setShowNew(!showNew)}
                    className="text-slate-400 hover:text-slate-600"
                  >
                    {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                }
              />

              <Input
                size="sm"
                variant="bordered"
                label="Confirm New Password"
                placeholder="Re-enter new password"
                type={showNew ? "text" : "password"}
                value={confirmPassword}
                onValueChange={setConfirmPassword}
                startContent={<Lock size={15} className="text-slate-400" />}
              />

              
              {error && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">
                  {error}
                </p>
              )}
              {success && (
                <p className="rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-600">
                  {success}
                </p>
              )}
            </ModalBody>

            <ModalFooter>
              <Button variant="light" onPress={onClose}>
                Cancel
              </Button>
              <Button
                isLoading={isLoading}
                onPress={() => handleSubmit(onClose)}
                className="bg-gradient-to-r from-indigo-500 to-sky-400 font-medium text-white"
              >
                Save Password
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}

export default ChangePasswordModal;
