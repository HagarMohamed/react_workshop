import { Avatar, Button } from "@heroui/react";
import {
  ArrowLeft,
  BadgeCheck,
  Bookmark,
  Eye,
  Globe,
  Heart,
  Link as LinkIcon,
  MessageCircle,
  Share2,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import AppLayout from "../components/AppLayout.jsx";
import CommentSection from "../components/CommentSection.jsx";
import { getPostLikes, getSinglePost } from "../data/postServices.js";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import PostSkeleton from "../components/PostSkeleton.jsx";

function PostDetailsPage() {
  const {logout} = useAuth();
  
   const { id } = useParams();
   const navigate = useNavigate();
   const user = JSON.parse(localStorage.getItem('user'))

  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);


 const [liked, setLiked] = useState(false);
 const [likeCount, setLikeCount] = useState(0);



useEffect(() => {
    if (!post) return;
    const userid = post.likes?.find((uid) => uid === user?._id);
    setLiked(Boolean(userid));
    setLikeCount(post.likesCount ?? 0);
  }, [post, user?._id]);


  useEffect(() => {
    const fetchPostDetails = async () => {
      try {
        setIsLoading(true);
        const postData = await getSinglePost(id);
        setPost(postData.data?.post);
      } catch (err) {
        if (err.response?.status === 401) {
        logout();
      }
        setError(err.response?.data?.message || "Failed to load post details");
      } finally {
        setIsLoading(false);
      }
    };

    if (id) fetchPostDetails();
  }, [id]);


  if (isLoading) {
    return (
      <AppLayout>
        <PostSkeleton count={3}/>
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
    { Icon: Heart, value: likeCount, label: "Likes" },
    { Icon: MessageCircle, value: post.commentsCount ?? 0, label: "Comments" },
    { Icon: Share2, value: post.sharesCount ?? 0, label: "Shares" },
    {
      Icon: Bookmark,
      value: post.bookmarked ? "Saved" : "Not saved",
      label: "Bookmark",
    },
  ];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };


  const handleLikePost = async() =>{
  try{
    // console.log("handleLikePost")
    const res = await getPostLikes(post._id)
    console.log(res.data.liked, "likedddddddd")
    setLiked(res.data?.liked)
    setLikeCount(res.data?.likesCount)
    // if(liked){
    //   setLikeCount(likeCount + 1)
    // }else{
    //   setLikeCount(likeCount - 1)
    // }
    

  }
  catch (err) {
      console.error("No Likes:", err);
    } finally {
      setIsLoading(false);
   }
}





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

          {post.image && (
            <img
              src={post.image}
              alt="post image"
              className="h-full max-h-[520px] w-full rounded-xl object-cover"
            />
          )}

          
          <div className="flex flex-col gap-4">

            <div className="flex items-center gap-3">
              <Avatar src={post.user?.photo} name={post.user?.name} />
              <div>
                <p className="flex items-center gap-1 text-sm font-medium text-slate-800">
                  {post.user?.name}
                  <BadgeCheck size={14} className="text-sky-500" />
                </p>
                <p className="flex items-center gap-1.5 text-xs text-slate-400">
                  <span>@{post.user?.username}</span>
                  <span>·</span>
                  <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                  {post.privacy && (
                    <>
                      <span>·</span>
                      <span className="inline-flex items-center gap-0.5 capitalize">
                        <Globe size={11} /> {post.privacy}
                      </span>
                    </>
                  )}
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
              <Button
                size="sm"
                variant={liked ? "solid" : "flat"}
                color={liked ? "danger" : "default"}
                startContent={<Heart size={14} fill={liked ? "currentColor" : "none"} />}
                onPress={handleLikePost}
              >
                {liked ? "Liked" : "Like"}
              </Button>
              <Button
                size="sm"
                variant="flat"
                startContent={<LinkIcon size={14} />}
                onPress={handleCopyLink}
              >
                {copied ? "Copied!" : "Copy Link"}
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
