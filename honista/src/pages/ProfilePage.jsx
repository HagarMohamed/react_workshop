import { Tab, Tabs } from "@heroui/react";

import AppLayout from "../components/AppLayout.jsx";
import ProfileHeader from "../components/ProfileHeader.jsx";
import ProfileSidebar from "../components/ProfileSidebar.jsx";
import { profilePhotos } from "../data/mockData.js";

const tabNames = ["Posts", "Reels", "Saved", "Liked Posts", "Tagged"];

function ProfilePage() {
  return (
    <AppLayout>
      <div className="flex gap-4">
        <div className="flex flex-1 flex-col gap-4">
          <ProfileHeader />

          <Tabs variant="underlined" aria-label="Profile sections">
            {tabNames.map((name) => (
              <Tab key={name} title={name}>
                {/* Only the Posts tab has photos in this demo */}
                {name === "Posts" ? (
                  <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
                    {profilePhotos.map((src) => (
                      <img
                        key={src}
                        src={src}
                        alt="Post"
                        className="aspect-square w-full rounded-lg object-cover"
                      />
                    ))}
                  </div>
                ) : (
                  <p className="py-8 text-center text-sm text-slate-400">
                    Nothing here yet.
                  </p>
                )}
              </Tab>
            ))}
          </Tabs>
        </div>

        <ProfileSidebar />
      </div>
    </AppLayout>
  );
}

export default ProfilePage;
