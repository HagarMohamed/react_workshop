import axios from "axios";

const POSTS_URL = "https://route-posts.routemisr.com/posts";

export const getAllPosts = async () => {
  const token = localStorage.getItem("token");
  console.log("Current Token:", token);

  const response = await axios.get(POSTS_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  console.log(response, "response")
  return response.data;
};



export const getSinglePost = async (postId) => {
  const token = localStorage.getItem("token");

  const response = await axios.get(`${POSTS_URL}/${postId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};



export const createPost = async (body, imageFile, privacy = "public") => {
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
};


export const updatePost = async (postId, body, imageFile) => {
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
};

export const deletePost = async (postId) => {
  const token = localStorage.getItem("token");

  const response = await axios.delete(`${POSTS_URL}/${postId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      token: token,
    },
  });

  return response.data;
};




export const getPostLikes = async (postId) => {
  const token = localStorage.getItem("token");

  const response = await axios.put(`${POSTS_URL}/${postId}/like`,{}, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  console.log("response likeess", response.data)
  return response.data;
};





export const togglePostBookmark = async (postId) => {
  const token = localStorage.getItem("token");

  const { data } = await axios.put(
    `${POSTS_URL}/${postId}/bookmark`,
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