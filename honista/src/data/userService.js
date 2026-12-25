import axios from "axios";

const USERS_URL = "https://route-posts.routemisr.com/users";

export const getUserProfile = async () => {
  const token = localStorage.getItem("token");

  const response = await axios.get(`${USERS_URL}/profile-data`, {
    headers: {
      Authorization: `Bearer ${token}`,
      token: token,
    },
  });

  return response.data;
};


export const getUserPosts = async (userId) => {
  const token = localStorage.getItem("token");

  const response = await axios.get(`${USERS_URL}/${userId}/posts`, {
    headers: {
      Authorization: `Bearer ${token}`,
      token: token,
    },
  });

  return response.data;
};


export const uploadUserPhoto = async (photoFile) => {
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
};


export const getUserBookmarks = async () => {
  const token = localStorage.getItem("token");

  const { data } = await axios.get(`${USERS_URL}/bookmarks`, {
    headers: {
      Authorization: `Bearer ${token}`,
      token: token,
    },
  });

  return data;
};