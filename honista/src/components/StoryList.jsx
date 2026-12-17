import { Avatar } from "@heroui/react";
import { stories } from "../data/mockData.js";

// Row of round story avatars at the top of the feed.
function StoryList() {
  return (
    <div className="flex gap-4 overflow-x-auto pb-2">
      {stories.map((story) => (
        <div key={story.id} className="flex flex-col items-center gap-1">
          <Avatar
            src={story.avatar}
            isBordered
            color="secondary"
            className="h-14 w-14"
          />
          <span className="text-xs text-slate-600">{story.name}</span>
        </div>
      ))}
    </div>
  );
}

export default StoryList;
