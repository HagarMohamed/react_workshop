import axios from "axios";

const USERS_URL = "https://route-posts.routemisr.com/users";

export const getUserProfile = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.get(`${USERS_URL}/profile-data`, {
      headers: {
        Authorization: `Bearer ${token}`,
        token: token,
      },
    });

    return response.data;
  } catch (err) {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    throw err;
  }
};

export const getUserPosts = async (userId) => {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.get(`${USERS_URL}/${userId}/posts`, {
      headers: {
        Authorization: `Bearer ${token}`,
        token: token,
      },
    });

    return response.data;
  } catch (err) {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    throw err;
  }
};

export const uploadUserPhoto = async (photoFile) => {
  try {
    const token = localStorage.getItem("token");

    const formData = new FormData();
    formData.append("photo", photoFile);

    const response = await axios.put(`${USERS_URL}/upload-photo`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        token: token,
      },
    });

    return response.data;
  } catch (err) {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    throw err;
  }
};

export const getUserBookmarks = async () => {
  try {
    const token = localStorage.getItem("token");

    const { data } = await axios.get(`${USERS_URL}/bookmarks`, {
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
