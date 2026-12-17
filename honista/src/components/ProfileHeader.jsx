import { Avatar, Button, Link } from "@heroui/react";
import { BadgeCheck, MapPin, Link as LinkIcon, CalendarDays } from "lucide-react";
import { currentUser } from "../data/mockData.js";

// Cover photo, avatar, name, bio and the four numbers (posts, followers...).
function ProfileHeader() {
  const { stats } = currentUser;

  const statItems = [
    { label: "Posts", value: stats.posts },
    { label: "Followers", value: stats.followers },
    { label: "Following", value: stats.following },
    { label: "Likes", value: stats.likes },
  ];

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <img
        src="https://picsum.photos/seed/cover-lake/1200/300"
        alt="Cover"
        className="h-40 w-full object-cover"
      />

      <div className="p-4">
        <div className="-mt-14 flex items-end justify-between">
          <Avatar
            src={currentUser.avatar}
            isBordered
            className="h-24 w-24 border-white"
          />
          <div className="flex gap-2">
            <Button color="primary" size="sm" radius="full">
              Edit Profile
            </Button>
            <Button variant="bordered" size="sm" radius="full">
              Message
            </Button>
          </div>
        </div>

        <div className="mt-2 flex items-center gap-1">
          <h1 className="text-lg font-semibold text-slate-800">{currentUser.name}</h1>
          <BadgeCheck size={18} className="text-sky-500" />
        </div>
        <p className="text-sm text-slate-400">@{currentUser.username}</p>
        <p className="mt-2 text-sm text-slate-700">{currentUser.bio}</p>

        <div className="mt-2 flex flex-wrap gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <MapPin size={14} /> {currentUser.location}
          </span>
          <span className="flex items-center gap-1">
            <LinkIcon size={14} />
            <Link href={currentUser.website} size="sm" isExternal>
              {currentUser.website}
            </Link>
          </span>
          <span className="flex items-center gap-1">
            <CalendarDays size={14} /> Joined {currentUser.joined}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-4 text-center">
          {statItems.map((item) => (
            <div key={item.label}>
              <p className="font-semibold text-slate-800">{item.value}</p>
              <p className="text-xs text-slate-500">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProfileHeader;
