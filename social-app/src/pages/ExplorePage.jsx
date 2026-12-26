import { useEffect, useState } from "react";
import { Card, CardBody, Chip, Input } from "@heroui/react";
import { Compass, Flame, Image as ImageIcon, Search, Heart, MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppLayout from "../components/AppLayout.jsx";
import PostSkeleton from "../components/PostSkeleton.jsx";
import { getAllPosts } from "../data/postServices.js";

function ExplorePage() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all"); 
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchExplorePosts = async () => {
      try {
        setIsLoading(true);
        const res = await getAllPosts();
        setPosts(res.data?.posts || []);
      } catch (err) {
        console.error("Failed to load explore posts:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchExplorePosts();
  }, []);

  
  const filteredPosts = posts
    .filter((post) => {
      const matchesSearch =
        post.body?.toLowerCase().includes(search.toLowerCase()) ||
        post.user?.name?.toLowerCase().includes(search.toLowerCase());

      if (filter === "photos") return matchesSearch && Boolean(post.image);
      return matchesSearch;
    })
    .sort((a, b) => {
      if (filter === "trending") {
        return (b.likesCount ?? 0) - (a.likesCount ?? 0);
      }
      return 0;
    });

  return (
    <AppLayout>
      <div className="mx-auto flex max-w-3xl flex-col gap-4">
       
        <Card shadow="sm" className="rounded-2xl border border-slate-100 bg-white">
          <CardBody className="gap-3 p-4">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Compass size={19} />
                </div>
                <div>
                  <h1 className="text-lg font-semibold text-slate-800">Explore</h1>
                  <p className="text-xs text-slate-400">
                    Discover trending posts and creators
                  </p>
                </div>
              </div>

              <Input
                size="sm"
                variant="bordered"
                placeholder="Search posts or people..."
                value={search}
                onValueChange={setSearch}
                startContent={<Search size={15} className="text-slate-400" />}
                className="w-full sm:w-64"
              />
            </div>

            
            <div className="flex gap-2">
              <Chip
                size="sm"
                variant={filter === "all" ? "solid" : "flat"}
                color={filter === "all" ? "primary" : "default"}
                className="cursor-pointer"
                onClick={() => setFilter("all")}
              >
                All Posts
              </Chip>

              <Chip
                size="sm"
                variant={filter === "photos" ? "solid" : "flat"}
                color={filter === "photos" ? "primary" : "default"}
                startContent={<ImageIcon size={13} />}
                className="cursor-pointer"
                onClick={() => setFilter("photos")}
              >
                Photos
              </Chip>

              <Chip
                size="sm"
                variant={filter === "trending" ? "solid" : "flat"}
                color={filter === "trending" ? "primary" : "default"}
                startContent={<Flame size={13} />}
                className="cursor-pointer"
                onClick={() => setFilter("trending")}
              >
                Trending
              </Chip>
            </div>
          </CardBody>
        </Card>

        
        {isLoading ? (
          <PostSkeleton count={2} />
        ) : filteredPosts.length === 0 ? (
          <p className="py-12 text-center text-sm text-slate-400">
            No matching posts found.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {filteredPosts.map((post) => (
              <div
                key={post._id}
                onClick={() => navigate(`/post/${post._id}`)}
                className="group relative aspect-square cursor-pointer overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
              >
                {post.image ? (
                  <img
                    src={post.image}
                    alt={post.body || "Post"}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-indigo-50 to-sky-50 p-4">
                    <p className="line-clamp-4 text-xs font-medium text-slate-700">
                      {post.body}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      @{post.user?.username}
                    </p>
                  </div>
                )}

                
                <div className="absolute inset-0 flex items-center justify-center gap-4 bg-slate-900/50 text-xs font-semibold text-white opacity-0 transition group-hover:opacity-100">
                  <span className="flex items-center gap-1">
                    <Heart size={15} fill="currentColor" /> {post.likesCount ?? 0}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle size={15} fill="currentColor" /> {post.commentsCount ?? 0}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}

export default ExplorePage;
