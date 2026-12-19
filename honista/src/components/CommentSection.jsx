import { useEffect, useState } from "react";
import { Avatar, Button, Input } from "@heroui/react";
import { Heart } from "lucide-react";
import { createComment, getPostComments } from "../data/commentService.js";

// List of comments plus a box to write a new one.
function CommentSection({ postId, topComment }) {

  const currentUser = JSON.parse(localStorage.getItem("user")) || {};

  const [comments, setComments] = useState(topComment ? [topComment] : []);
  const [newText, setNewText] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isPosting, setIsPosting] = useState(false);


    const fetchComments = async () => {
    try {
      setIsLoading(true);
      const res = await getPostComments(postId, 1, 10);
      setComments(res.data?.comments || []);
    } catch (err) {
      console.error("Failed to fetch comments:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (postId) {
      fetchComments();
    }
  }, [postId]);

  const handlePost = async () => {
    if (newText.trim() === "") return;

    try {
      setIsPosting(true);
      await createComment(postId, newText);
      setNewText("");
      // بنرجع نجيب القائمة محدثة من السيرفر عشان الكومنت الجديد يظهر ببياناته كاملة
      await fetchComments();
    } catch (err) {
      console.error("Failed to post comment:", err);
    } finally {
      setIsPosting(false);
    }
  };


  // const handlePost = () => {
  //   // Ignore empty comments
  //   if (newText.trim() === "") return;

  //   const newComment = {
  //     id: Date.now(),
  //     user: { name: currentUser.name, avatar: currentUser.avatar },
  //     text: newText,
  //     timeAgo: "now",
  //     likes: 0,
  //   };

  //   // Put the new comment first
  //   setComments([newComment, ...comments]);
  //   setNewText("");
  // };

  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-sm font-semibold text-slate-800">
        Comments ({comments.length})
      </h3>

      {/* صندوق كتابة كومنت جديد */}
      <div className="flex gap-2">
        <Avatar src={currentUser.photo} name={currentUser.name} size="sm" />
        <Input
          size="sm"
          variant="bordered"
          placeholder="Add a comment..."
          value={newText}
          onValueChange={setNewText}
          onKeyDown={(e) => e.key === "Enter" && handlePost()}
        />
        <Button
          color="primary"
          size="sm"
          isLoading={isPosting}
          onPress={handlePost}
        >
          Post
        </Button>
      </div>

      {/* عرض الكومنتات */}
      {isLoading && comments.length === 0 ? (
        <p className="text-xs text-slate-400">Loading comments...</p>
      ) : comments.length === 0 ? (
        <p className="text-xs text-slate-400">No comments yet. Be the first!</p>
      ) : (
        comments.map((comment) => (
          <div key={comment._id || comment.id} className="flex gap-2">
            <Avatar
              src={comment.commentCreator?.photo}
              name={comment.commentCreator?.name}
              size="sm"
            />
            <div className="flex-1 text-sm">
              <p>
                <span className="font-medium text-slate-800">
                  {comment.commentCreator?.name || "User"}
                </span>{" "}
                <span className="text-xs text-slate-400">
                  {comment.createdAt
                    ? new Date(comment.createdAt).toLocaleDateString()
                    : ""}
                </span>
              </p>
              <p className="text-slate-700">{comment.content}</p>
            </div>
            <span className="flex items-center gap-1 text-xs text-slate-400">
              <Heart size={14} /> {comment.likes?.length ?? 0}
            </span>
          </div>
        ))
      )}
    </div>
  );
}

export default CommentSection;