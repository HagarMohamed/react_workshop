import { Avatar, Button, Card, CardBody, Input } from "@heroui/react";
import { Search } from "lucide-react";
import { suggestedUsers } from "../data/mockData.js";

// Right column on the home page: search, trending image and suggested users.
function ExplorePanel() {
  return (
    <Card shadow="sm" className="hidden w-72 shrink-0 self-start lg:block">
      <CardBody className="gap-4">
        <h2 className="font-semibold text-slate-800">Explore</h2>

        <Input
          placeholder="Search"
          size="sm"
          variant="bordered"
          startContent={<Search size={16} className="text-slate-400" />}
        />

        <div>
          <p className="mb-2 text-sm font-medium text-slate-700">Trending Now</p>
          <img
            src="https://picsum.photos/seed/trending/400/200"
            alt="Trending"
            className="h-24 w-full rounded-xl object-cover"
          />
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium text-slate-700">Suggested for you</p>
          {suggestedUsers.map((user) => (
            <div key={user.id} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Avatar src={user.avatar} size="sm" />
                <div className="text-xs">
                  <p className="font-medium text-slate-800">{user.name}</p>
                  <p className="text-slate-400">@{user.username}</p>
                </div>
              </div>
              <Button size="sm" color="primary" radius="full" className="h-6 min-w-0 px-3 text-xs">
                Follow
              </Button>
            </div>
          ))}
        </div>
      </CardBody>
    </Card>
  );
}

export default ExplorePanel;
