import axios from "axios";

const BASE_URL = "https://route-posts.routemisr.com";

export const signupUser = async (userData) => {
    
 const  response  = await axios.post(`${BASE_URL}/users/signup`, userData, {
  
    headers: {
      "Content-Type": "application/json",
    },
  });
  console.log("response", response);
  if(response.data.success){
    localStorage.setItem("token", response.data?.token);
    localStorage.setItem("user", JSON.stringify(response.data?.user));
  }

  return response.data;
};





export const loginUser = async (credentials) => {
  const response = await axios.post(`${BASE_URL}/users/signin`, credentials, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  console.log("response", response);
  if(response.data.success){
    localStorage.setItem("token", response.data?.data?.token);
    localStorage.setItem("user", JSON.stringify(response.data?.data?.user));
  }

  return response.data;
};  




// {
//     "success": true,
//     "message": "account created",
//     "data": {
//         "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoiNmIyNTcyMjdmYmM4NDYwMDBiYTNiMGVlIiwiaWF0IjoxNzk3NjE2MTY3LCJleHAiOjE3OTgyMjA5NjcsImF1ZCI6ImxpbmtlZC1wb3N0cy1jbGllbnQiLCJpc3MiOiJsaW5rZWQtcG9zdHMtYXBpIn0.oDvWmW1u6QvPo-1DMs7RZQiE-7-NZi0tr_RX99-KUt4",
//         "tokenType": "Bearer",
//         "expiresIn": "7d",
//         "user": {
//             "_id": "6b257227fbc846000ba3b0ee",
//             "name": "Hagar Abdo",
//             "username": "hagar",
//             "email": "hagar@gmail.com",
//             "photo": "https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/default-profile.png",
//             "cover": ""
//         }
//     }
// }


export const changePassword = async (pass, newPass) => {

  const token = localStorage.getItem("token");
  
  const newPassword = {"password": pass, "newPassword": newPass}
  const response = await axios.patch(`${BASE_URL}/users/change-password`, newPassword, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  console.log("response", response);
  
  return response.data;
}; 