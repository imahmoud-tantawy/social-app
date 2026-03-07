import axios from "axios";



const baseURl = import.meta.env.VITE_BASE_URL
console.log(baseURl, "auth servises");



export async function deletePost(postId, token) {
  let data = await axios.delete(`${baseURl}/posts/${postId}`, {
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    }
  })
  return data
}

export async function getAllPosts() {
  let token = localStorage.getItem("userToken")

  let data = await axios.get(`${baseURl}/posts`, {
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    }
  })

  return data
}