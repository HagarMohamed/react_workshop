import { useEffect, useState } from "react";
import { Avatar, Button, Card, CardBody, Spinner, Tab, Tabs } from "@heroui/react";
import { Bell, CheckCheck, Heart, MessageCircle, Share2, UserPlus } from "lucide-react";
import AppLayout from "../components/AppLayout.jsx";
import { useNavigate } from "react-router-dom";
import { getNotifications, markAllNotificationsAsRead, markNotificationAsRead } from "../data/notifacation.js";
import { useAuth } from "../context/AuthContext.jsx";



function NotificationsPage() {
   const {logout, count, setNotificationCount} = useAuth();

  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [activeTab, setActiveTab] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [isMarkingAll, setIsMarkingAll] = useState(false);

  const fetchNotifications = async () => {
      try {
        setIsLoading(true);
        const isUnreadOnly = activeTab === "unread"? true : null;
        const res = await getNotifications(isUnreadOnly, 1, 20);
        setNotifications(res.data?.notifications || []);
      } catch (err) {
        if (err.response?.status === 401) {
        logout();
      }
        console.error("Failed to fetch notifications:", err);
      } finally {
        setIsLoading(false);
      }
    };

  useEffect(() => {    
    fetchNotifications();
  }, [activeTab]);

  
const getNotificationUI = (item) => {
    switch (item.type) {
      case "like_post":
        return {
          text: "liked your post",
          icon: <Heart size={12} className="fill-white text-white" />,
          badgeColor: "bg-rose-500",
        };
      case "comment_post":
        return {
          text: item.entity?.topComment?.content
            ? `commented: "${item.entity.topComment.content}"`
            : "commented on your post",
          icon: <MessageCircle size={12} className="text-white" />,
          badgeColor: "bg-sky-500",
        };
      case "follow_user":
        return {
          text: "started following you",
          icon: <UserPlus size={12} className="text-white" />,
          badgeColor: "bg-indigo-500",
        };
      case "share_post":
        return {
          text: "shared your post",
          icon: <Share2 size={12} className="text-white" />,
          badgeColor: "bg-emerald-500",
        };
      default:
        return {
          text: "interacted with you",
          icon: <Bell size={12} className="text-white" />,
          badgeColor: "bg-slate-500",
        };
    }
  };

  

  const handleNotificationClick = async(item) => {
    if (!item.isRead) {
      try {
        await markNotificationAsRead(item._id);
        const newNotifications = notifications.map((notification) =>
            notification._id === item._id ? { ...notification, isRead: true } : notification
          )
        setNotifications((newNotifications));
         // fetchNotifications();
         
        
        setNotificationCount(count - 1)
      } catch (err) {
        console.error("Failed to mark notification as read:", err);
      }
    }
    if (item.entityType === "post" && item.entityId && item.entity) {
      navigate(`/post/${item.entityId}`);
    } else if (item.entityType === "user" && item.entityId) {
      navigate(`/profile`);
    }
  };


  const handleMarkAllRead = async () => {
  try {
    setIsMarkingAll(true);
    await markAllNotificationsAsRead();
    if (activeTab === "unread") {
      setNotifications([]);
    } else {
      const newNotifications = notifications.map((notification) =>({ ...notification, isRead: true } 
          ));
        setNotifications((newNotifications))
    }
  } catch (err) {
    console.error("Failed to mark all as read:", err);
  } finally {
    setIsMarkingAll(false);
    setNotificationCount(0)
  }
};
  

  return (
    <AppLayout>
      <div className="mx-auto max-w-2xl">
        <Card shadow="sm" className="rounded-2xl border border-slate-100 bg-white">
          <CardBody className="gap-4 p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Bell size={18} />
                </div>
                <div>
                  <h1 className="text-lg font-semibold text-slate-800">
                    Notifications
                  </h1>
                  <p className="text-xs text-slate-400">
                    Stay updated with your latest activity
                  </p>
                </div>
              </div>

              <Button
                size="sm"
                variant="flat"
                color="primary"
                isLoading={isMarkingAll}
                onPress={handleMarkAllRead}
                startContent={!isMarkingAll && <CheckCheck size={15} />}
                >
                Mark all as read
              </Button>
            </div>

            <Tabs
              size="sm"
              variant="underlined"
              color="primary"
              selectedKey={activeTab}
              onSelectionChange={setActiveTab}
            >
              <Tab key="all" title="All" />
              <Tab key="unread" title="Unread" />
            </Tabs>

            {isLoading ? (
               <div className="flex justify-center py-10">
                <Spinner color="primary" size="md" />
              </div>
            ) : notifications.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-400">
                No notifications found.
              </p>
            ) : (
              <div className="flex flex-col gap-2">
                {notifications.map((item) => {
                  const { text, icon, badgeColor } = getNotificationUI(item);

                  return (
                    <div
                      key={item._id}
                      onClick={() => handleNotificationClick(item)}
                      className={`flex cursor-pointer items-center justify-between rounded-xl p-3 transition ${
                        !item.isRead
                          ? "bg-indigo-50/50 hover:bg-indigo-50"
                          : "hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative shrink-0">
                          <Avatar
                            src={item.actor?.photo}
                            name={item.actor?.name}
                            size="md"
                          />
                          <span
                            className={`absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full ring-2 ring-white ${badgeColor}`}
                          >
                            {icon}
                          </span>
                        </div>

                        <div className="text-sm">
                          <p className="text-slate-700">
                            <span className="font-semibold text-slate-900">
                              {item.actor?.name}
                            </span>{" "}
                            {text}
                          </p>
                          <span className="text-xs text-slate-400">
                            {new Date(item.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      {!item.isRead && (
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-indigo-500" />
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </CardBody>
        </Card>
      </div>
    </AppLayout>
  );
}

export default NotificationsPage;
