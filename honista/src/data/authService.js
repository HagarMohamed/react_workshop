import axios from "axios";

const BASE_URL = "https://routemisr.com";

export const signupUser = async (userData) => {
    
 const { data } = await axios.post(`${BASE_URL}/signup`, userData, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return data;
};


