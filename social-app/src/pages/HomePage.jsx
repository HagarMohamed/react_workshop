import AppLayout from "../components/AppLayout.jsx";
import PostCard from "../components/PostCard.jsx";
import ExplorePanel from "../components/ExplorePanel.jsx";
import { getAllPosts } from "../data/postServices.js";
import { useEffect, useState } from "react";
import CreatePost from "../components/CreatePost.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import PostSkeleton from "../components/PostSkeleton.jsx";

function HomePage() {
  const {logout} = useAuth();

  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

   const fetchPosts = async () => {
    try {
      setIsLoading(true);
      //await new Promise((resolve) => setTimeout(resolve, 2000));
      const res = await getAllPosts();
      setPosts(res.data?.posts || []);
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
      }
      setError(err.response?.data?.message || "Failed to load posts");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  //if (isLoading) return <p className="text-center p-10">Loading posts...</p>;
  if (error) return <p className="text-center text-red-500 p-10">{error}</p>;


  return (
    <AppLayout>
      <div className="flex gap-4">
        <div className="flex flex-1 flex-col gap-4">
          <CreatePost onPostCreated={fetchPosts}/>
          {isLoading && <PostSkeleton count={3}/>}
          {posts.map((post) => (
            <PostCard key={post.id} post={post}  onPostUpdated={fetchPosts}/>
          ))}
        </div>

        <ExplorePanel />
      </div>
    </AppLayout>
  );
}

export default HomePage;
