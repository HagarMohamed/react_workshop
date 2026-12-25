import { Avatar, Button, Card, CardBody, CardFooter, CardHeader } from "@heroui/react";
import { BookmarkCheck, Heart, MessageCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { togglePostBookmark } from "../data/postServices";


export default function BookmarkCard({post, updateBookmarks}) {
     const navigate = useNavigate();
     const postId = post._id || post.id;

    const handleRemoveBookmark = async( postId) => {
        //e.stopPropagation();
    
        try{
          const res = await togglePostBookmark(postId); 
          console.log(res, "bookmark card")
          const bookMarked = res.data?.bookmarked
            updateBookmarks();

        }catch (err) {
            console.error("Failed to save bookmark:", err);
          } 
        // if (e?.stopPropagation) e.stopPropagation();
        //setIsSaved((prev) => !prev);
      };

  return (
    <>
    <div>
       
        <Card shadow="sm"
      className="rounded-2xl border border-slate-100 bg-white transition hover:shadow-md"
    >
      <CardHeader className="flex items-center justify-between pb-2">
        <div className="flex items-center gap-3">
          <Avatar src={post.user?.photo} name={post.user?.name} size="sm" />
          <div>
            <p className="text-sm font-semibold text-slate-800">
              {post.user?.name}
            </p>
            <p className="text-xs text-slate-400">
              @{post.user?.username} ·{" "}
              {post.createdAt
                ? new Date(post.createdAt).toLocaleDateString()
                : ""}
            </p>
          </div>
        </div>

        <Button
          size="sm"
          variant="flat"
          color="primary"
          startContent={<BookmarkCheck size={15} />}
          onPress={() =>handleRemoveBookmark(post.id)}
        >
          Saved
        </Button>
      </CardHeader>

      <CardBody 
      onClick={() => navigate(`/post/${postId}`)}
      className="gap-3 pt-1">
        <p className="text-sm leading-relaxed text-slate-700">{post.body}</p>

        {post.image && (
          <img
            src={post.image}
            alt="Saved post"
            className="max-h-72 w-full rounded-xl object-cover"
          />
        )}
      </CardBody>

      <CardFooter className="gap-5 border-t border-slate-100 pt-2.5 text-xs text-slate-500">
        <span className="flex items-center gap-1">
          <Heart size={15} className="text-slate-400" />
          {post.likesCount} Likes
        </span>
        <span className="flex items-center gap-1">
          <MessageCircle size={15} className="text-slate-400" />
          {post.commentsCount} Comments
        </span>
      </CardFooter>
    </Card>
    </div>
    </>
  );
}
