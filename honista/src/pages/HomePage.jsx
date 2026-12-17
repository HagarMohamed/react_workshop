import AppLayout from "../components/AppLayout.jsx";
import StoryList from "../components/StoryList.jsx";
import PostCard from "../components/PostCard.jsx";
import ExplorePanel from "../components/ExplorePanel.jsx";
import { posts } from "../data/mockData.js";

function HomePage() {
  return (
    <AppLayout>
      <div className="flex gap-4">
        {/* Feed */}
        <div className="flex flex-1 flex-col gap-4">
          <StoryList />
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>

        <ExplorePanel />
      </div>
    </AppLayout>
  );
}

export default HomePage;
