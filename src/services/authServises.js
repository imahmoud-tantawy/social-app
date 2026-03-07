import axios from "axios";



const baseURl = import.meta.env.VITE_BASE_URL
console.log(baseURl, "auth servises");



export async function regisretUser(body) {
  let data = await axios.post(`${baseURl}/users/signup`, body, {
    headers: {
      "Content-Type": "application/json"
    }

  })

  return data
}

export async function loginUser(body) {
  let data = await axios.post(`${baseURl}/users/signin`, body, {
    headers: {
      "Content-Type": "application/json"
    }
  })
  return data
}

export async function changePassword(body, token) {
  let data = await axios.patch(`${baseURl}/users/change-password`, body, {
    headers: {
      "token": token
    }
  })
  return data
}