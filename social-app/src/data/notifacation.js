

import axios from "axios";

const NOTIFICATIONS_URL = "https://route-posts.routemisr.com/notifications";

export const getNotifications = async (unread , page = 1, limit = 100) => {
  const token = localStorage.getItem("token");

  const { data } = await axios.get(NOTIFICATIONS_URL, {
    params: { unread, page, limit },
    headers: {
      Authorization: `Bearer ${token}`,
      token: token,
    },
  });

  return data;
};



export const markNotificationAsRead = async (notificationId) => {
  const token = localStorage.getItem("token");

  const { data } = await axios.patch(
    `${NOTIFICATIONS_URL}/${notificationId}/read`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
        token: token,
      },
    }
  );

  return data;
};


export const getUnreadCount = async () => {
  const token = localStorage.getItem("token");

  const { data } = await axios.get(`${NOTIFICATIONS_URL}/unread-count`, {
    headers: {
      Authorization: `Bearer ${token}`,
      token: token,
    },
  });

  return data;
};




export const markAllNotificationsAsRead = async () => {
  const token = localStorage.getItem("token");

  const { data } = await axios.patch(
    `${NOTIFICATIONS_URL}/read-all`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
        token: token,
      },
    }
  );

  return data;
};

