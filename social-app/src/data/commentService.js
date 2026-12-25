import axios from "axios";

const POSTS_URL = "https://route-posts.routemisr.com/posts";

export const getPostComments = async (postId, page = 1, limit = 10) => {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.get(`${POSTS_URL}/${postId}/comments`, {
      params: { page, limit },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    console.log(response.data, "comments");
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

export const createComment = async (postId, content, imageFile) => {
  try {
    const token = localStorage.getItem("token");

    const formData = new FormData();
    if (content) {
      formData.append("content", content);
    }

    if (imageFile) {
      formData.append("image", imageFile);
    }

    const response = await axios.post(
      `${POSTS_URL}/${postId}/comments`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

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

export const updateComment = async (postId, commentId, content, imageFile) => {
  try {
    const token = localStorage.getItem("token");

    const formData = new FormData();
    if (content && content.trim()) {
      formData.append("content", content);
    }
    if (imageFile) {
      formData.append("image", imageFile);
    }

    const response = await axios.put(
      `${POSTS_URL}/${postId}/comments/${commentId}`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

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
