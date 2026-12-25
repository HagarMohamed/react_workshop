import { useRef, useState } from "react";
import {
  Avatar,
  Button,
  Card,
  CardBody,
  Divider,
  Select,
  SelectItem,
  Textarea,
} from "@heroui/react";
import { Globe, ImagePlus, Lock, Send, Users, X } from "lucide-react";
import { createPost } from "../data/postServices";
import { Link } from "react-router-dom";

function CreatePost({ onPostCreated }) {
  const currentUser = JSON.parse(localStorage.getItem("user")) || {};
  const firstName = currentUser.name?.split(" ")[0] || "there";
  const fileInputRef = useRef(null);

  const [body, setBody] = useState("");
  const [privacy, setPrivacy] = useState("public");
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  // choose image
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  // delete image
  const handleRemoveImage = () => {
    setImageFile(null);
    setPreviewUrl("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async () => {
    if (!body.trim() && !imageFile) return;

    try {
      setError("");
      setIsSubmitting(true);
      await createPost(body, imageFile, privacy);

      setBody("");
      handleRemoveImage();

      if (onPostCreated) {
        onPostCreated();
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to publish post");
    } finally {
      setIsSubmitting(false);
    }
  };





  return (
    <Card
      shadow="sm"
      className="w-full rounded-2xl border border-slate-100 bg-white"
    >
      <CardBody className="gap-3 p-4">
        {/* Header: Avatar + Name + Privacy Select */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/profile" className="flex items-center gap-3 hover:opacity-80 transition">
            <Avatar
              src={currentUser.photo}
              name={currentUser.name}
              size="md"
              isBordered
              color="primary"
            />
            <div>
             <p className="text-sm font-semibold text-slate-800">
                {currentUser.name || "User"}
              </p>
              <p className="text-xs text-slate-400">
                @{currentUser.username || "member"}
              </p>
            </div>
            </Link>
          </div>

          <Select
            aria-label="Post privacy"
            size="sm"
            variant="flat"
            className="w-32"
            selectedKeys={[privacy]}
            onSelectionChange={(keys) => setPrivacy(Array.from(keys)[0])}
          >
            <SelectItem key="public" startContent={<Globe size={14} />}>
              Public
            </SelectItem>
            <SelectItem key="following" startContent={<Users size={14} />}>
              Friends
            </SelectItem>
            <SelectItem key="only_me" startContent={<Lock size={14} />}>
              Only Me
            </SelectItem>
          </Select>
        </div>

        {/* Post Textarea */}
        <Textarea
          minRows={2}
          maxRows={6}
          variant="flat"
          placeholder={`What's on your mind, ${firstName}? ✨`}
          value={body}
          onValueChange={setBody}
          classNames={{
            inputWrapper:
              "bg-slate-50/80 hover:bg-slate-100/70 focus-within:!bg-slate-50 rounded-xl shadow-none",
            input: "text-sm text-slate-800 placeholder:text-slate-400",
          }}
        />

        {/* Image Preview */}
        {previewUrl && (
          <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
            <img
              src={previewUrl}
              alt="Post preview"
              className="max-h-72 w-full object-cover"
            />
            <button
              type="button"
              onClick={handleRemoveImage}
              aria-label="Remove selected image"
              className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-slate-900/75 text-white backdrop-blur-sm transition hover:bg-red-500"
            >
              <X size={15} />
            </button>
          </div>
        )}

        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-1.5 text-xs text-red-600">
            {error}
          </p>
        )}

        <Divider className="my-0.5 bg-slate-100" />

        {/* Footer: Add Photo + Post Button */}
        <div className="flex items-center justify-between">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />

          <Button
            size="sm"
            variant="light"
            onPress={() => fileInputRef.current?.click()}
            startContent={<ImagePlus size={18} className="text-emerald-500" />}
            className="font-medium text-slate-600 hover:bg-emerald-50 hover:text-emerald-600"
          >
            Add Photo
          </Button>

          <Button
            size="sm"
            isLoading={isSubmitting}
            isDisabled={!body.trim() && !imageFile}
            onPress={handleSubmit}
            endContent={!isSubmitting && <Send size={14} />}
            className="bg-gradient-to-r from-indigo-500 to-sky-400 px-5 font-medium text-white shadow-sm"
          >
            Post
          </Button>
        </div>
      </CardBody>
    </Card>
  );
}

export default CreatePost;
