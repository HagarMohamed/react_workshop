import { Avatar, Button } from "@heroui/react";
import {
  Home,
  Compass,
  MessageCircle,
  Bell,
  Bookmark,
  LogOut,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

import Logo from "./Logo.jsx";
import { useEffect, useState } from "react";
import { getUnreadCount } from "../data/notifacation.js";
import { useAuth } from "../context/AuthContext.jsx";

function Sidebar() {
  const { count, setNotificationCount, logout, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [unreadCount, setUnreadCount] = useState(0);

  const fetchUnreadCount = async () => {
    try {
      const count = await getUnreadCount();
      console.log(count, "count notification");
      setUnreadCount(count.data?.unreadCount);
      setNotificationCount(count.data?.unreadCount);
    } catch (err) {
      console.error("Failed to fetch unread count:", err);
    }
  };

  useEffect(() => {
    fetchUnreadCount();
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const menuItems = [
    { label: "Home", Icon: Home, path: "/home" },
    { label: "Explore", Icon: Compass, path: "/explore" },
    { label: "Notifications", Icon: Bell, path: "/notification", badge: count },
    { label: "Bookmarks", Icon: Bookmark, path: "/bookmark" },
  ];

  return (
    <aside className="sticky top-0 hidden h-screen w-56 shrink-0 flex-col justify-between p-4 md:flex">
      <div className="flex flex-col gap-6">
        <Logo />

        <nav className="flex flex-col gap-1">
          {menuItems.map(({ label, Icon, path, badge }) => {
            const isActive = location.pathname === path;

            return (
              <Button
                key={label}
                variant={isActive ? "solid" : "light"}
                className={`justify-start ${
                  isActive
                    ? "bg-gradient-to-r from-indigo-500 to-sky-400 text-white"
                    : ""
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

      {user && (
        <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 p-2">
          <div
            onClick={() => navigate("/profile")}
            className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5"
          >
            <Avatar src={user.photo} name={user.name} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-slate-800">
                {user.name}
              </p>
              <p className="truncate text-[11px] text-slate-400">
                @{user.username}
              </p>
            </div>
          </div>

          <Button
            isIconOnly
            size="sm"
            variant="light"
            aria-label="Logout"
            onPress={handleLogout}
            className="text-slate-400 hover:bg-red-50 hover:text-red-500"
          >
            <LogOut size={16} />
          </Button>
        </div>
      )}
    </aside>
  );
}

export default Sidebar;
