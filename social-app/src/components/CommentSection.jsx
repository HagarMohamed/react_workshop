import { useEffect, useRef, useState } from "react";
import { Avatar, Button, Input } from "@heroui/react";
import { Check, Heart, ImagePlus, Pencil, X } from "lucide-react";
import { createComment, getPostComments, updateComment } from "../data/commentService.js";

// List of comments plus a box to write a new one.
function CommentSection({ postId, topComment }) {

  const currentUser = JSON.parse(localStorage.getItem("user")) || {};
   const fileInputRef = useRef(null);
   const editFileInputRef = useRef(null);

  const [comments, setComments] = useState(topComment ? [topComment] : []);
  const [newText, setNewText] = useState("");
  const [imageFile, setImageFile] = useState(null);
   const [previewUrl, setPreviewUrl] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isPosting, setIsPosting] = useState(false);


  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [editImageFile, setEditImageFile] = useState(null);
  const [editPreviewUrl, setEditPreviewUrl] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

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


  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setPreviewUrl("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handlePost = async () => {
    if (newText.trim() === "" && !imageFile) return;

    try {
      setIsPosting(true);
      await createComment(postId, newText, imageFile);
      setNewText("");
      setImageFile(null)
      handleRemoveImage();
      await fetchComments();
    } catch (err) {
      console.error("Failed to post comment:", err);
    } finally {
      setIsPosting(false);
    }
  };


   const startEditing = (comment) => {
    setEditingId(comment._id);
    setEditText(comment.content || "");
    setEditImageFile(null);
    setEditPreviewUrl(comment.image || "");
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditText("");
    setEditImageFile(null);
    setEditPreviewUrl("");
  };

  const handleEditImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setEditImageFile(file);
    setEditPreviewUrl(URL.createObjectURL(file));
  };



  const handleSaveEdit = async (commentId) => {
    if (editText.trim() === "" && !editImageFile && !editPreviewUrl) return;

    try {
      setIsUpdating(true);
      await updateComment(postId, commentId, editText, editImageFile);
      cancelEditing();
      await fetchComments();
    } catch (err) {
      console.error("Failed to update comment:", err.response?.data || err);
    } finally {
      setIsUpdating(false);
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

      {/* New Comment*/}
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

        <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />

          <Button
            isIconOnly
            size="sm"
            variant="flat"
            aria-label="Upload comment image"
            onPress={() => fileInputRef.current?.click()}
          >
            <ImagePlus size={16} className="text-slate-600" />
          </Button>

        <Button
          color="primary"
          size="sm"
          isLoading={isPosting}
          onPress={handlePost}
        >
          Post
        </Button>

        {/* معاينة الصورة المختارة قبل النشر */}
        {previewUrl && (
          <div className="relative mr-10 w-fit">
            <img
              src={previewUrl}
              alt="Preview"
              className="h-20 w-20 rounded-lg border border-slate-200 object-cover"
            />
            <button
              type="button"
              onClick={handleRemoveImage}
              aria-label="Remove image"
              className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-slate-800 text-white hover:bg-red-500"
            >
              <X size={12} />
            </button>
          </div>
        )}
        
      </div>

      

      {/* show comments */}
      {isLoading && comments.length === 0 ? (
        <p className="text-xs text-slate-400">Loading comments...</p>
      ) : comments.length === 0 ? (
        <p className="text-xs text-slate-400">No comments yet. Be the first!</p>
      ) : (
        comments.map((comment) => {

          const isOwner = comment.commentCreator?._id === currentUser._id;
          const isEditing = editingId === comment._id;

          return (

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

              {isOwner && !isEditing && (
                    <button
                      type="button"
                      onClick={() => startEditing(comment)}
                      className="text-xs text-slate-400 hover:text-sky-600"
                      aria-label="Edit comment"
                    >
                      <Pencil size={13} />
                    </button>
                  )}
             {isEditing ? (
                  <div className="mt-1.5 flex flex-col gap-2">
                    <div className="flex items-center gap-1.5">
                      <Input
                        size="sm"
                        variant="bordered"
                        value={editText}
                        onValueChange={setEditText}
                      />

                      <input
                        ref={editFileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleEditImageChange}
                        className="hidden"
                      />

                      <Button
                        isIconOnly
                        size="sm"
                        variant="flat"
                        onPress={() => editFileInputRef.current?.click()}
                      >
                        <ImagePlus size={14} />
                      </Button>

                      <Button
                        isIconOnly
                        size="sm"
                        color="primary"
                        isLoading={isUpdating}
                        onPress={() => handleSaveEdit(comment._id)}
                      >
                        <Check size={14} />
                      </Button>

                      <Button
                        isIconOnly
                        size="sm"
                        variant="light"
                        onPress={cancelEditing}
                      >
                        <X size={14} />
                      </Button>
                    </div>

                    {editPreviewUrl && (
                      <img
                        src={editPreviewUrl}
                        alt="Edit preview"
                        className="h-16 w-16 rounded-lg border object-cover"
                      />
                    )}
                  </div>
                ) : (
                  <>
                    {comment.content && (
                      <p className="text-slate-700">{comment.content}</p>
                    )}
                    {comment.image && (
                      <img
                        src={comment.image}
                        alt="Comment attachment"
                        className="mt-1.5 max-h-40 rounded-lg object-cover"
                      />
                    )}
                  </>
                )}
              </div>

              <span className="flex items-center gap-1 text-xs text-slate-400">
                <Heart size={14} /> {comment.likes?.length ?? 0}
              </span>
            </div>
        )
        })
      )}
      
    </div>
  );
}


export default CommentSection;