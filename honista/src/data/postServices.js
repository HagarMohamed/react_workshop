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
