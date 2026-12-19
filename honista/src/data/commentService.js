import axios from "axios";


const POSTS_URL = "https://route-posts.routemisr.com/posts";

export const getPostComments = async (postId, page = 1, limit = 10) => {
  const token = localStorage.getItem("token");

  const response = await axios.get(`${POSTS_URL}/${postId}/comments`, {
    params: { page, limit }, 
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  console.log(response.data, "comments")
  return response.data
};

export const createComment = async (postId, content) => {
  const token = localStorage.getItem("token");

  const formData = new FormData();
  formData.append("content", content);

  const response = await axios.post(
    `${POSTS_URL}/${postId}/comments`,
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

