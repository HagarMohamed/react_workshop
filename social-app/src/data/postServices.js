import axios from "axios";

const POSTS_URL = "https://route-posts.routemisr.com/posts";

export const getAllPosts = async () => {
  try {
    const token = localStorage.getItem("token");
    console.log("Current Token:", token);

    const response = await axios.get(POSTS_URL, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log(response, "response");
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

export const getSinglePost = async (postId) => {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.get(`${POSTS_URL}/${postId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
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

export const createPost = async (body, imageFile, privacy = "public") => {
  try {
    const token = localStorage.getItem("token");

    const formData = new FormData();
    if (body && body.trim()) {
      formData.append("body", body);
    }
    if (imageFile) {
      formData.append("image", imageFile);
    }
    if (privacy) {
      formData.append("privacy", privacy);
    }

    const response = await axios.post(POSTS_URL, formData, {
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

export const updatePost = async (postId, body, imageFile) => {
  try {
    const token = localStorage.getItem("token");

    const formData = new FormData();
    if (body && body.trim()) {
      formData.append("body", body);
    }
    if (imageFile) {
      formData.append("image", imageFile);
    }

    const response = await axios.put(`${POSTS_URL}/${postId}`, formData, {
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

export const deletePost = async (postId) => {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.delete(`${POSTS_URL}/${postId}`, {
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

export const getPostLikes = async (postId) => {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.put(
      `${POSTS_URL}/${postId}/like`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    console.log("response likeess", response.data);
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

export const togglePostBookmark = async (postId) => {
  try {
    const token = localStorage.getItem("token");

    const { data } = await axios.put(
      `${POSTS_URL}/${postId}/bookmark`,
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
