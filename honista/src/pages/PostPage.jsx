import { Avatar, Button } from "@heroui/react";
import {
  ArrowLeft,
  BadgeCheck,
  Bookmark,
  Eye,
  Heart,
  Link as LinkIcon,
  MessageCircle,
  Share2,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import AppLayout from "../components/AppLayout.jsx";
import CommentSection from "../components/CommentSection.jsx";
import { posts } from "../data/mockData.js";

function PostPage() {
  const { postId } = useParams();
  const navigate = useNavigate();

  // Find the post that matches the id in the URL
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return (
      <AppLayout>
        <p className="p-8 text-slate-500">Post not found.</p>
      </AppLayout>
    );
  }

  const stats = [
    { Icon: Heart, value: post.likes },
    { Icon: MessageCircle, value: post.comments },
    { Icon: Share2, value: post.shares },
    { Icon: Bookmark, value: post.saves },
    { Icon: Eye, value: post.views },
  ];

  return (
    <AppLayout>
      <div className="rounded-2xl bg-white p-4 shadow-sm">
        <Button
          variant="light"
          size="sm"
          startContent={<ArrowLeft size={16} />}
          onPress={() => navigate(-1)}
        >
          Back
        </Button>

        <div className="mt-3 grid gap-6 md:grid-cols-2">
          {/* Left: big photo */}
          <img
            src={post.image}
            alt={post.caption}
            className="h-full max-h-[520px] w-full rounded-xl object-cover"
          />

          {/* Right: details */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Avatar src={post.user.avatar} />
              <div>
                <p className="flex items-center gap-1 text-sm font-medium text-slate-800">
                  {post.user.name}
                  <BadgeCheck size={14} className="text-sky-500" />
                </p>
                <p className="text-xs text-slate-400">
                  @{post.user.username} · {post.timeAgo} · {post.location}
                </p>
              </div>
            </div>

            <p className="text-slate-800">
              {post.caption}{" "}
              <span className="text-sky-500">{post.hashtags.join(" ")}</span>
            </p>

            <div className="flex flex-wrap gap-4 text-sm text-slate-600">
              {stats.map(({ Icon, value }, index) => (
                <span key={index} className="flex items-center gap-1">
                  <Icon size={16} /> {value}
                </span>
              ))}
            </div>

            <div className="flex gap-2">
              <Button size="sm" variant="flat" startContent={<Heart size={14} />}>
                Like
              </Button>
              <Button size="sm" variant="flat" startContent={<LinkIcon size={14} />}>
                Copy Link
              </Button>
            </div>

            <CommentSection />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

export default PostPage;
