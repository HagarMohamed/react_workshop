import axios from "axios";

const NOTIFICATIONS_URL = "https://route-posts.routemisr.com/notifications";

export const getNotifications = async (unread, page = 1, limit = 100) => {
  try {
    const token = localStorage.getItem("token");

    const { data } = await axios.get(NOTIFICATIONS_URL, {
      params: { unread, page, limit },
      headers: {
        Authorization: `Bearer ${token}`,
        token: token,
      },
    });

    return data;
  } catch (err) {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    throw err;
  }
};

export const markNotificationAsRead = async (notificationId) => {
  try {
    const token = localStorage.getItem("token");

    const { data } = await axios.patch(
      `${NOTIFICATIONS_URL}/${notificationId}/read`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
          token: token,
        },
      },
    );

    return data;
  } catch (err) {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    throw err;
  }
};

export const getUnreadCount = async () => {
  try {
    const token = localStorage.getItem("token");

    const { data } = await axios.get(`${NOTIFICATIONS_URL}/unread-count`, {
      headers: {
        Authorization: `Bearer ${token}`,
        token: token,
      },
    });

    return data;
  } catch (err) {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    throw err;
  }
};

export const markAllNotificationsAsRead = async () => {
  try {
    const token = localStorage.getItem("token");

    const { data } = await axios.patch(
      `${NOTIFICATIONS_URL}/read-all`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
          token: token,
        },
      },
    );

    return data;
  } catch (err) {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    throw err;
  }
};
