import { useState } from "react";
import { Avatar, Button, Card, CardBody, CardHeader } from "@heroui/react";
import { Heart, MessageCircle, Send, MoreHorizontal } from "lucide-react";
import { useNavigate } from "react-router-dom";

// One post in the feed. The heart button toggles "liked" with local state.
function PostCard({ post }) {
  const navigate = useNavigate();
  const [liked, setLiked] = useState(false);

  return (
    <Card shadow="sm" className="w-full">
      <CardHeader className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar src={post.user.avatar} size="sm" />
          <div>
            <p className="text-sm font-medium text-slate-800">{post.user.name}</p>
            <p className="text-xs text-slate-400">@{post.user.username}</p>
          </div>
        </div>
        <Button isIconOnly variant="light" size="sm" aria-label="More options">
          <MoreHorizontal size={18} />
        </Button>
      </CardHeader>

      <CardBody className="gap-3 pt-0">
        {/* Click the image to open the post page */}
        <img
          src={post.image}
          alt={post.caption}
          className="h-64 w-full cursor-pointer rounded-xl object-cover"
          onClick={() => navigate(`/post/${post.id}`)}
        />

        <div className="flex items-center gap-4 text-sm text-slate-600">
          <button
            className="flex items-center gap-1"
            onClick={() => setLiked(!liked)}
          >
            <Heart
              size={18}
              className={liked ? "text-red-500" : ""}
              fill={liked ? "currentColor" : "none"}
            />
            {post.likes}
          </button>
          <span className="flex items-center gap-1">
            <MessageCircle size={18} />
            {post.comments}
          </span>
          <Send size={18} />
        </div>

        <p className="text-sm text-slate-700">
          {post.caption}{" "}
          <span className="text-sky-500">{post.hashtags.join(" ")}</span>
        </p>
      </CardBody>
    </Card>
  );
}

export default PostCard;
