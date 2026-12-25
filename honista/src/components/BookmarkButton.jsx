
import { useState } from "react";
import { Button } from "@heroui/react";
import { Bookmark } from "lucide-react";
import { togglePostBookmark } from "../data/postServices";

function BookmarkButton({ postId, isBookMarked = false}) {
  const [isSaved, setIsSaved] = useState(isBookMarked ?? false);
 // const [isLoading, setIsLoading] = useState(false);



  const handleToggle = async() => {

    try{
      const res = await togglePostBookmark(postId); 
      const bookMarked = res.data?.bookmarked
      setIsSaved(bookMarked)
    }catch (err) {
        console.error("Failed to save bookmark:", err);
      } 
    // if (e?.stopPropagation) e.stopPropagation();
    //setIsSaved((prev) => !prev);
  };

  return (
    <Button
      size="sm"
      variant={isSaved ? "flat" : "light"}
      color={isSaved ? "primary" : "default"}
      aria-label={isSaved ? "Remove bookmark" : "Save post"}
      isIconOnly={true}
      onPress={handleToggle}
      startContent={
        <Bookmark
          size={17}
          className={isSaved ? "text-indigo-600" : "text-slate-500"}
          fill={isSaved ? "currentColor" : "none"}
        />
      }
      className="transition"
    >
    </Button>
  );
}

export default BookmarkButton;
