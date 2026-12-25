
import { useEffect, useState } from "react";
import {
  Avatar,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Input,
} from "@heroui/react";
import {
  Bookmark,
  BookmarkCheck,
  Heart,
  MessageCircle,
  Search,
} from "lucide-react";
import AppLayout from "../components/AppLayout.jsx";
import { getUserBookmarks } from "../data/userService.js";
import BookmarkCard from "../components/BookmarkCard.jsx";


function BookmarksPage() {
  const [savedPosts, setSavedPosts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

 const fetchBookmarks = async () => {
      try {
        setIsLoading(true);
        const res = await getUserBookmarks();
        console.log("Bookmarks Response:", res);

        const list = res.data?.bookmarks || [];
        setSavedPosts(list);
      } catch (err) {
        console.error("Failed to fetch bookmarks:", err);
      } finally {
        setIsLoading(false);
      }
    };

    useEffect(()=>{
        fetchBookmarks();
    }, []);


    const filteredPosts = savedPosts.filter(
    (post) =>
      post.body?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.user?.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="mx-auto flex max-w-3xl flex-col gap-4">
        
        <Card shadow="sm" className="rounded-2xl border border-slate-100 bg-white">
          <CardBody className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Bookmark size={20} />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-slate-800">
                  Saved Posts
                </h1>
                <p className="text-xs text-slate-400">
                  {savedPosts.length} {savedPosts.length === 1 ? "item" : "items"} 
                </p>
              </div>
            </div>

          </CardBody>
        </Card>

       {isLoading ? (
          <p className="py-10 text-center text-sm text-slate-400">
            Loading saved posts...
          </p>
        ) : filteredPosts.length === 0 ? (
          <Card shadow="sm" className="rounded-2xl border border-slate-100 bg-white">
            <CardBody className="flex flex-col items-center justify-center gap-2 py-14 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                <Bookmark size={22} />
              </div>
              <p className="text-sm font-medium text-slate-700">
                No saved posts found
              </p>
              <p className="max-w-xs text-xs text-slate-400">
                Posts you bookmark will appear here so you can easily find them later.
              </p>
            </CardBody>
          </Card>
        ) : (
          <div className="flex flex-col gap-3">
            {filteredPosts.map((post) => (
              <BookmarkCard post={post} key={post.id} updateBookmarks={fetchBookmarks}/>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}

export default BookmarksPage;
