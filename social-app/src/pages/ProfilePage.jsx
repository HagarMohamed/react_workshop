import { Tab, Tabs } from "@heroui/react";

import AppLayout from "../components/AppLayout.jsx";
import ProfileHeader from "../components/ProfileHeader.jsx";
import ProfileSidebar from "../components/ProfileSidebar.jsx";
import { profilePhotos } from "../data/mockData.js";
import { useEffect, useState } from "react";
import { getUserPosts, getUserProfile } from "../data/userService.js";
import { useAuth } from "../context/AuthContext.jsx";
import PostSkeleton from "../components/PostSkeleton.jsx";

const tabNames = ["Posts", "Reels", "Saved", "Liked Posts", "Tagged"];

function ProfilePage() {

  const {logout} = useAuth();

   const [userData, setUserData] = useState(null);
  const [userPosts, setUserPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);


  const fetchProfile = async () =>{
    try {
        setIsLoading(true);

        const profileRes = await getUserProfile();
        console.log("Profile Response:", profileRes);


        const user = profileRes.data?.user;
        localStorage.setItem(
          "user",
          JSON.stringify(user)
        );
        setUserData(user);
    }catch (err) {
      if (err.response?.status === 401) {
        logout();
      }
        console.error("Profile error:", err);
      } finally {
        setIsLoading(false);
      }

  }

  const fetchProfileDataWithPosts = async () => {
      try {
        setIsLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 2000));
        const profileRes = await getUserProfile();
        console.log("Profile Response:", profileRes);

        const user = profileRes.data?.user;
        localStorage.setItem(
          "user",
          JSON.stringify(user)
        );
        setUserData(user);

        if (user?._id) {
          const postsRes = await getUserPosts(user._id);
          console.log("User Posts Response:", postsRes);
          setUserPosts(postsRes.data?.posts || postsRes.posts || []);
        }
      } catch (err) {
        if (err.response?.status === 401) {
        logout();
      }
        console.error("Profile error:", err);
      } finally {
        setIsLoading(false);
      }
    };

  useEffect(() => {
    fetchProfileDataWithPosts();
  }, []);


if (isLoading) {
    return (
      <AppLayout>
        <PostSkeleton count={3}/>
      </AppLayout>
    );
    
  }

  return (
     <AppLayout>
      <div className="flex gap-4">
        <div className="flex flex-1 flex-col gap-4">
          <ProfileHeader user={userData} postsCount={userPosts.length} onProfileUpdated={fetchProfile}/>

          <Tabs variant="underlined" aria-label="Profile sections">
            {tabNames.map((name) => (
              <Tab key={name} title={name}>
                {name === "Posts" ? (
                  userPosts.length === 0 ? (
                    <p className="py-8 text-center text-sm text-slate-400">
                      No posts yet.
                    </p>
                  ) : (
                    <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
                      {userPosts.map((post) =>
                        post.image ? (
                          <img
                            key={post._id}
                            src={post.image}
                            alt={post.body || "Post"}
                            className="aspect-square w-full rounded-lg object-cover"
                          />
                        ) : (
                          <div
                            key={post._id}
                            className="flex aspect-square w-full items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-3 text-center text-xs text-slate-600"
                          >
                            {post.body}
                          </div>
                        )
                      )}
                    </div>
                  )
                ) : (
                  <p className="py-8 text-center text-sm text-slate-400">
                    Nothing here yet.
                  </p>
                )}
              </Tab>
            ))}
          </Tabs>
        </div>

        <ProfileSidebar user={userData} />
      </div>
    </AppLayout>
  );
}

export default ProfilePage;
