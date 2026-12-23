import { Avatar, Button } from "@heroui/react";
import { Home, Compass, MessageCircle, Bell, Bookmark } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

import Logo from "./Logo.jsx";

// Menu items. "badge" is the red unread counter (optional).
const menuItems = [
  { label: "Home", Icon: Home, path: "/home" },
  { label: "Explore", Icon: Compass, path: "/home" },
  { label: "Notifications", Icon: Bell, path: "/notification", badge: 4 },
  { label: "Bookmarks", Icon: Bookmark, path: "/home" },
];

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className="hidden w-56 shrink-0 flex-col justify-between p-4 md:flex">
      <div className="flex flex-col gap-6">
        <Logo />

        <nav className="flex flex-col gap-1">
          {menuItems.map(({ label, Icon, path, badge }) => {
            // Only the first item with this path is highlighted
            const isActive = label === "Home" && location.pathname === path;

            return (
              <Button
                key={label}
                variant={isActive ? "solid" : "light"}
                className={`justify-start ${
                  isActive ? "bg-gradient-to-r from-indigo-500 to-sky-400 text-white" : ""
                }`}
                startContent={<Icon size={18} />}
                endContent={
                  badge ? (
                    <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                      {badge}
                    </span>
                  ) : null
                }
                onPress={() => navigate(path)}
              >
                {label}
              </Button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;
