import { useState } from "react";
import { Avatar, Button, Input } from "@heroui/react";
import { Heart } from "lucide-react";
import { comments as initialComments, currentUser } from "../data/mockData.js";

// List of comments plus a box to write a new one.
function CommentSection() {
  const [comments, setComments] = useState(initialComments);
  const [newText, setNewText] = useState("");

  const handlePost = () => {
    // Ignore empty comments
    if (newText.trim() === "") return;

    const newComment = {
      id: Date.now(),
      user: { name: currentUser.name, avatar: currentUser.avatar },
      text: newText,
      timeAgo: "now",
      likes: 0,
    };

    // Put the new comment first
    setComments([newComment, ...comments]);
    setNewText("");
  };

  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-sm font-semibold text-slate-800">
        Comments ({comments.length})
      </h3>

      <div className="flex gap-2">
        <Avatar src={currentUser.avatar} size="sm" />
        <Input
          size="sm"
          variant="bordered"
          placeholder="Add a comment..."
          value={newText}
          onValueChange={setNewText}
        />
        <Button color="primary" size="sm" onPress={handlePost}>
          Post
        </Button>
      </div>

      {comments.map((comment) => (
        <div key={comment.id} className="flex gap-2">
          <Avatar src={comment.user.avatar} size="sm" />
          <div className="flex-1 text-sm">
            <p>
              <span className="font-medium text-slate-800">{comment.user.name}</span>{" "}
              <span className="text-xs text-slate-400">{comment.timeAgo}</span>
            </p>
            <p className="text-slate-700">{comment.text}</p>
          </div>
          <span className="flex items-center gap-1 text-xs text-slate-400">
            <Heart size={14} /> {comment.likes}
          </span>
        </div>
      ))}
    </div>
  );
}

export default CommentSection;
