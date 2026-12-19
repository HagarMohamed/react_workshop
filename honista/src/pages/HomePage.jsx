import AppLayout from "../components/AppLayout.jsx";
import PostCard from "../components/PostCard.jsx";
import ExplorePanel from "../components/ExplorePanel.jsx";
import { getAllPosts } from "../data/postServices.js";
import { useEffect, useState } from "react";
import CreatePost from "../components/CreatePost.jsx";

function HomePage() {

   const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPosts = async () => {
    try {
      setIsLoading(true);
      const response = await getAllPosts();
      console.log("Posts Response:", response);

      const postsList = Array.isArray(response)
        ? response
        : response.data?.posts || response.posts || [];
      setPosts(postsList);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load posts");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  if (isLoading) return <p className="text-center p-10">Loading posts...</p>;
  if (error) return <p className="text-center text-red-500 p-10">{error}</p>;


  return (
    <AppLayout>
      <div className="flex gap-4">
        {/* Feed */}
        <div className="flex flex-1 flex-col gap-4">
          <CreatePost onPostCreated={fetchPosts}/>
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
