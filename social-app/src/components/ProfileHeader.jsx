import { Avatar, Button, Link } from "@heroui/react";
import {
  BadgeCheck,
  MapPin,
  Link as LinkIcon,
  CalendarDays,
  Mail,
  Camera,
} from "lucide-react";
import { uploadUserPhoto } from "../data/userService";
import { useRef, useState } from "react";
import ChangePasswordModal from "./ChangePasswordModal";

function ProfileHeader({ user, postsCount = 0, onProfileUpdated }) {
  const fileInputRef = useRef(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!user) return null;

  const handlePhotoChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      const res = await uploadUserPhoto(file);
      console.log("Upload Photo Response:", res);

      // const newPhotoUrl = res.data?.photo;
      // if (newPhotoUrl) {
      //   const savedUser = JSON.parse(localStorage.getItem("user")) || {};
      //   localStorage.setItem(
      //     "user",
      //     JSON.stringify({ ...savedUser, photo: newPhotoUrl })
      //   );
      // }

      if (onProfileUpdated) {
        onProfileUpdated();
      }
    } catch (err) {
      console.error("Failed to upload photo:", err.response?.data || err);
    } finally {
      setIsUploading(false);
    }
  };

  const statItems = [
    { label: "Posts", value: user.postsCount ?? postsCount },
    {
      label: "Followers",
      value: user.followersCount ?? user.followers?.length ?? 0,
    },
    {
      label: "Following",
      value: user.followingCount ?? user.following?.length ?? 0,
    },
    {
      label: "Bookmarks",
      value: user.bookmarksCount ?? user.bookmarks?.length ?? 0,
    },
  ];

  const joinedDate = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      })
    : "2026";

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <img
        src="https://picsum.photos/seed/cover-lake/1200/300"
        alt="Cover"
        className="h-40 w-full object-cover"
      />

      <div className="p-4">
        <div className="-mt-14 flex items-end justify-between">
          <div className="relative">
            <Avatar
              src={user.photo}
              name={user.name}
              isBordered
              className={`h-24 w-24 border-white ${isUploading ? "opacity-50" : ""}`}
            />

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="hidden"
            />
            <button
              type="button"
              disabled={isUploading}
              onClick={() => fileInputRef.current?.click()}
              aria-label="Change profile photo"
              className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-white shadow-md transition hover:bg-indigo-700 disabled:opacity-50"
            >
              <Camera size={15} />
            </button>
          </div>
          <Button
            color="primary"
            size="sm"
            radius="full"
            onPress={() => setIsModalOpen(true)}
          >
            Change Password
          </Button>
        </div>

        <div className="mt-2 flex items-center gap-1">
          <h1 className="text-lg font-semibold text-slate-800">{user.name}</h1>
          <BadgeCheck size={18} className="text-sky-500" />
        </div>
        <p className="text-sm text-slate-400">@{user.username}</p>

        {user.bio && <p className="mt-2 text-sm text-slate-700">{user.bio}</p>}

        <div className="mt-2 flex flex-wrap gap-4 text-xs text-slate-500">
          {user.email && (
            <span className="flex items-center gap-1">
              <Mail size={14} /> {user.email}
            </span>
          )}

          {user.location && (
            <span className="flex items-center gap-1">
              <MapPin size={14} /> {user.location}
            </span>
          )}

          {user.website && (
            <span className="flex items-center gap-1">
              <LinkIcon size={14} />
              <Link href={user.website} size="sm" isExternal>
                {user.website}
              </Link>
            </span>
          )}

          <span className="flex items-center gap-1">
            <CalendarDays size={14} /> Joined {joinedDate}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-4 border-t border-slate-100 pt-3 text-center">
          {statItems.map((item) => (
            <div key={item.label}>
              <p className="font-semibold text-slate-800">{item.value}</p>
              <p className="text-xs text-slate-500">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
      <ChangePasswordModal  isOpen={isModalOpen} onOpenChange={setIsModalOpen}/>
    </div>
  );
}

export default ProfileHeader;
