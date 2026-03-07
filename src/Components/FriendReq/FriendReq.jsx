
import React, { useContext, useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import { toast } from "react-toastify";

export default function FriendReq() {
  const { token, user } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const { data } = await axios.get(
        "https://route-posts.routemisr.com/users/suggestions?limit=50",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log("Fetched suggestions:", data); // 🔹 لوج
      if (data.message === "success") setUsers(data.data.suggestions || []);
    } catch (err) {
      console.error("Error fetching users:", err);
      toast.error("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [token]);

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  const toggleFollow = async (u) => {
    const isFollowing = u.followers?.includes(user?._id);
    try {
      const url = `https://route-posts.routemisr.com/users/${u._id}/${isFollowing ? 'unfollow' : 'follow'}`;
      const { data } = await axios.put(url, {}, { headers: { Authorization: `Bearer ${token}` } });
      if (data.message === "success") {
        toast.success(isFollowing ? "Unfollowed user" : "Followed user");
        setUsers(prev =>
          prev.map(obj =>
            obj._id === u._id
              ? { ...obj, followers: isFollowing ? obj.followers.filter(f => f !== user._id) : [...obj.followers, user._id] }
              : obj
          )
        );
      }
    } catch (err) {
      console.error("Error toggling follow:", err);
      toast.error("Failed to follow/unfollow");
    }
  };

  if (loading) {
    return (
      <aside className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#1877f2]"></div>
      </aside>
    );
  }

  return (
    <aside className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 space-y-4">
      <div className="flex items-center gap-2">
        <FaSearch className="text-[#1877f2]" />
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full bg-[#f0f2f5] rounded-lg pl-9 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>

      <div className="space-y-3">
        {filteredUsers.length === 0 && (
          <p className="text-center text-gray-500 py-4">No users found</p>
        )}
        {filteredUsers.map(u => {
          const isFollowing = u.followers?.includes(user?._id);
          return (
            <div
              key={u._id}
              className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:shadow-md transition"
            >
              <div className="flex items-center gap-3">
                <img
                  src={u.photo || "https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/default-profile.png"}
                  alt={u.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-sm truncate">{u.name}</h3>
                  <p className="text-gray-500 text-xs truncate">@{u.name.replace(/\s+/g,'').toLowerCase()}</p>
                </div>
              </div>
              {u._id !== user?._id && (
                <button
                  onClick={() => toggleFollow(u)}
                  className={`px-3 py-1.5 rounded-lg font-bold text-sm transition-all ${
                    isFollowing
                      ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
                      : "bg-[#e7f3ff] text-[#1877f2] hover:bg-[#1877f2] hover:text-white"
                  }`}
                >
                  {isFollowing ? "Unfollow" : "Follow"}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}