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
import { getSinglePost } from "../data/postServices.js";
import { useEffect, useState } from "react";

function PostDetailsPage() {
  
  const { id } = useParams();
   const navigate = useNavigate();


  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");



  useEffect(() => {
    const fetchPostDetails = async () => {
      try {
        setIsLoading(true);
        const postData = await getSinglePost(id);
        setPost(postData);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load post details");
      } finally {
        setIsLoading(false);
      }
    };

    if (id) fetchPostDetails();
  }, [id]);


  if (isLoading) return <p className="text-center p-10">Loading post...</p>;
  if (error) return <p className="text-center text-red-500 p-10">{error}</p>;
  if (!post) return <p className="text-center p-10">Post not found</p>;



  if (isLoading) {
    return (
      <AppLayout>
        <p className="p-10 text-center text-slate-500">Loading post...</p>
      </AppLayout>
    );
  }

  if (error) {
    return (
      <AppLayout>
        <p className="p-10 text-center text-red-500">{error}</p>
      </AppLayout>
    );
  }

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

        <div className={`mt-3 grid gap-6 ${post.image ? "md:grid-cols-2" : "grid-cols-1"}`}>
          {/* العمود الشمال: الصورة لو موجودة */}
          {post.image && (
            <img
              src={post.image}
              alt={post.body || "Post image"}
              className="h-full max-h-[520px] w-full rounded-xl object-cover"
            />
          )}

          {/* Right: details */}
          <div className="flex flex-col gap-4">
            {/* بيانات صاحب البوست (user.photo, user.name, user.username) */}
            <div className="flex items-center gap-3">
              <Avatar src={post.user?.photo} name={post.user?.name} />
              <div>
                <p className="flex items-center gap-1 text-sm font-medium text-slate-800">
                  {post.user?.name}
                  <BadgeCheck size={14} className="text-sky-500" />
                </p>
                <p className="text-xs text-slate-400">
                  @{post.user?.username} ·{" "}
                  {new Date(post.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

           <p className="text-base leading-relaxed text-slate-800">
              {post.body}
            </p>

            <div className="flex flex-wrap gap-5 border-y border-slate-100 py-2.5 text-sm text-slate-600">
              {stats.map(({ Icon, value }, index) => (
                <span key={index} className="flex items-center gap-1.5">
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

            <CommentSection
              postId={post._id}
              topComment={post.topComment}
            />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

export default PostDetailsPage;
