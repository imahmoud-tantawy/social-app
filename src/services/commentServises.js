import axios from "axios";

const baseURl = import.meta.env.VITE_BASE_URL;

export async function getAllComments(postId) {

  const token = localStorage.getItem("userToken");

  const response = await axios.get(
    `${baseURl}/posts/${postId}/comments?page=1&limit=10`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
}

export async function createComment(postId, content) {
  const token = localStorage.getItem("userToken");

  const response = await axios.post(
    `${baseURl}/posts/${postId}/comments`,
    { content }, 
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  return response.data;
}