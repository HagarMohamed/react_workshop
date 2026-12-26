import { useEffect, useRef, useState } from "react";
import { Avatar, Button, Card, CardBody, CardHeader, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Textarea } from "@heroui/react";
import { Heart, MessageCircle, Send, MoreHorizontal, Pencil, Trash2, X, ImagePlus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { deletePost, getPostLikes, updatePost } from "../data/postServices";
import BookmarkButton from "./BookmarkButton";
import Swal from "sweetalert2";


function PostCard({ post, onPostUpdated }) {

const navigate = useNavigate();
 const [liked, setLiked] = useState(false);
 const [likeCount, setLikeCount] = useState(post.likesCount ?? 0);

const user = JSON.parse(localStorage.getItem('user'))

useEffect(() => {
  const userid = post.likes?.find((id) => id === user?._id);

  if (userid) {
    setLiked(true);
  }
}, [post.likes, user?._id]);

  

  const [isEditing, setIsEditing] = useState(false);
  const [editBody, setEditBody] = useState(post.body || "");
  const [editImageFile, setEditImageFile] = useState(null);
  const [editPreview, setEditPreview] = useState(post.image || "");
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef(null);

   const openPost = () => {
    navigate(`/post/${post._id}`);
  };


const handleDelete = async () => {
  const result = await Swal.fire({
    title: "Delete post?",
    text: "You won't be able to undo this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#ef4444",
    confirmButtonText: "Yes, delete it",
  });

  if (!result.isConfirmed) return;

   try {
      setIsLoading(true);
      await deletePost(post._id || post.id);
      if (onPostUpdated) onPostUpdated(); 
    } catch (err) {
      console.error("Failed to delete post:", err);
    } finally {
      setIsLoading(false);
    }
};


  // const handleDelete = async () => {
  //   try {
  //     setIsLoading(true);
  //     await deletePost(post._id || post.id);
  //     if (onPostUpdated) onPostUpdated(); 
  //   } catch (err) {
  //     console.error("Failed to delete post:", err);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };



  const handleSaveEdit = async () => {
    if (!editBody.trim() && !editImageFile && !editPreview) return;

    try {
      setIsLoading(true);
      await updatePost(post._id || post.id, editBody, editImageFile);
      setIsEditing(false);
      if (onPostUpdated) onPostUpdated(); 
    } catch (err) {
      console.error("Failed to update post:", err);
    } finally {
      setIsLoading(false);
    }
  };

const handleEditImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setEditImageFile(file);
    setEditPreview(URL.createObjectURL(file));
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
    <Card shadow="sm" className="w-full">
      <CardHeader className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar src={post.user.photo} size="sm" />
          <div>
            <p className="text-sm font-medium text-slate-800">{post.user.name}</p>
            <p className="text-xs text-slate-400">@{post.user.username}</p>
          </div>
        </div>
        <Button isIconOnly variant="light" size="sm" aria-label="More options">
          {user._id == post.user._id &&(
            <Dropdown placement="bottom-right">
              <DropdownTrigger>
                <Button isIconOnly variant="light" size="sm" aria-label="More options">
                  <MoreHorizontal size={18} />
                </Button>
              </DropdownTrigger>

              <DropdownMenu aria-label="Post actions">

                <DropdownItem
                key="edit"
                startContent={<Pencil size={15} />}
                onPress={() => {
                  setEditBody(post.body || "");
                  setEditPreview(post.image || "");
                  setEditImageFile(null);
                  setIsEditing(true);
                }}
              >
                Edit Post
              </DropdownItem>

                <DropdownItem
                key="delete"
                color="danger"
                className="text-danger"
                startContent={<Trash2 size={15} />}
                onPress={handleDelete}
              >
                Delete Post
              </DropdownItem>

              </DropdownMenu>
            </Dropdown>
          )
          }
        </Button>
      </CardHeader>

      <CardBody className="gap-3 pt-0">
        {isEditing ? (
          /* edit post*/
          <div className="flex flex-col gap-3 rounded-xl bg-slate-50 p-3">
            <Textarea
              minRows={2}
              value={editBody}
              onValueChange={setEditBody}
              variant="bordered"
              placeholder="Edit your post..."
            />

            {editPreview && (
              <div className="relative w-fit">
                <img
                  src={editPreview}
                  alt="Edit preview"
                  className="max-h-52 rounded-lg object-cover"
                />
                <button
                  type="button"
                  onClick={() => {
                    setEditPreview("");
                    setEditImageFile(null);
                  }}
                  className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900/75 text-white"
                >
                  <X size={13} />
                </button>
              </div>
            )}

            <div className="flex items-center justify-between">
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleEditImageChange}
                  className="hidden"
                />
                <Button
                  size="sm"
                  variant="flat"
                  startContent={<ImagePlus size={15} />}
                  onPress={() => fileInputRef.current?.click()}
                >
                  Change Photo
                </Button>
              </div>

              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="light"
                  onPress={() => setIsEditing(false)}
                >
                  Cancel
                </Button>
                <Button
                  size="sm"
                  color="primary"
                  isLoading={isLoading}
                  onPress={handleSaveEdit}
                >
                  Save
                </Button>
              </div>
            </div>
          </div>
        ) : (
          
          <>
            {post.image && (
              <img
                src={post.image}
                alt={post.body || "Post image"}
                className="h-64 w-full cursor-pointer rounded-xl object-cover"
                onClick={openPost}
              />
            )}

            {post.body && (
              <p
                onClick={openPost}
                className="cursor-pointer text-sm text-slate-700 hover:text-slate-900"
              >
                {post.body}
              </p>
            )}
          </>
        )}

        <div className="flex items-center gap-4 text-sm text-slate-600">
          <button
            className="flex items-center gap-1"
            onClick={() => 
              handleLikePost()
              // setLiked(!liked)
              }
          >
            <Heart
              size={18}
              className={liked ? "text-red-500" : ""}
              fill={liked ? "currentColor" : "none"}
              onPress={handleLikePost}
            />
            {likeCount}
          </button>

          <button
            onClick={openPost}
            className="flex items-center gap-1 hover:text-slate-900"
          >
            <MessageCircle size={18} />
            {post.commentsCount ?? 0}
          </button>

          <button
            onClick={openPost}
            className="flex items-center gap-1 hover:text-slate-900"
          >
            <BookmarkButton isBookMarked={post.bookmarked} postId={post._id}/>
          </button>

          <Send size={18} />
        </div>
      </CardBody>
    </Card>
  );
}


export default PostCard;
