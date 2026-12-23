import { Avatar, AvatarGroup, Button, Card, CardBody } from "@heroui/react";
import { ChevronRight } from "lucide-react";
import {
  followers,
  following,
  suggestedUsers,
} from "../data/mockData.js";


function SectionTitle({ title }) {
  return (
    <div className="flex items-center justify-between">
      <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
      <button className="text-xs text-sky-500">See all</button>
    </div>
  );
}

function AvatarRow({ avatars }) {
  return (
    <div className="flex items-center justify-between">
      <AvatarGroup max={5} size="sm">
        {avatars.map((src) => (
          <Avatar key={src} src={src} />
        ))}
      </AvatarGroup>
      <ChevronRight size={16} className="text-slate-400" />
    </div>
  );
}

function ProfileSidebar() {
  return (
    <Card shadow="sm" className="hidden w-64 shrink-0 self-start lg:block">
      <CardBody className="gap-5">

        <div className="flex flex-col gap-2">
          <SectionTitle title="Followers" />
          <AvatarRow avatars={followers} />
        </div>

        <div className="flex flex-col gap-2">
          <SectionTitle title="Following" />
          <AvatarRow avatars={following} />
        </div>

        <div className="flex flex-col gap-2">
          <SectionTitle title="Suggested Accounts" />
          {suggestedUsers.slice(0, 2).map((user) => (
            <div key={user.id} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Avatar src={user.avatar} size="sm" />
                <span className="text-xs font-medium text-slate-800">{user.name}</span>
              </div>
              <Button size="sm" variant="flat" color="primary" className="h-6 min-w-0 px-3 text-xs">
                Follow
              </Button>
            </div>
          ))}
        </div>
      </CardBody>
    </Card>
  );
}

export default ProfileSidebar;
