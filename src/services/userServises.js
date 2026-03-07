import axios from "axios";

const baseURL = import.meta.env.VITE_BASE_URL || "https://route-posts.routemisr.com";

export async function getAllUsers(token) {
  try {
    const res = await axios.get(`${baseURL}/users/suggestions?limit=10`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  } catch (err) {
    console.error("Error fetching users:", err);
    throw err;
  }
}

export async function toggleFollowUser(token, userId, isFollowing) {
  try {
    const action = isFollowing ? "unfollow" : "follow";
    const res = await axios.put(`${baseURL}/users/${userId}/${action}`, {}, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  } catch (err) {
    console.error("Error toggling follow:", err);
    throw err;
  }
}

export async function uploadProfilePhoto(token, photoFile) {
  const formData = new FormData();
  formData.append("photo", photoFile);

  try {
    const res = await axios.put(`${baseURL}/users/upload-photo`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data"
      },
    });
    return res.data;
  } catch (err) {
    console.error("Error uploading photo:", err);
    throw err;
  }
}