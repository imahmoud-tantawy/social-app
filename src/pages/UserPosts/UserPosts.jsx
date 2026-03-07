import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { AuthContext } from '../../Components/context/AuthContext'
import SideBar from '../../Components/SideBar/SideBar'
import FriendReq from '../../Components/FriendReq/FriendReq'
import PostCard from '../../Components/PostCard/PostCard'
import { toast } from 'react-toastify'
import { uploadProfilePhoto } from '../../services/userServises'
import { FaCamera, FaPencilAlt } from 'react-icons/fa'

export default function UserPosts() {
  const { token, user, setUser } = useContext(AuthContext)
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [preview, setPreview] = useState(null)

  const fetchMyPosts = async () => {
    if (!user?._id) return
    try {
      const { data } = await axios.get('https://route-posts.routemisr.com/posts/feed?limit=20&only=me', {
        headers: { authorization: `Bearer ${token}` }
      })
      if (data.message === 'success') {
        setPosts(data.posts || [])
      }
    } catch (error) {
      console.error('Error fetching my posts:', error)
      toast.error('Failed to load your posts')
    } finally {
      setLoading(false)
    }
  }

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Show local preview immediately
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);

    // Toast promise for better UX
    const uploadPromise = uploadProfilePhoto(token, file);

    toast.promise(uploadPromise, {
      pending: 'Updating your profile picture...',
      success: 'Profile picture updated! 🎉',
      error: 'Failed to update profile picture. ❌'
    });

    try {
      const data = await uploadPromise;
      if (data.message === 'success') {
        // Update global user state
        setUser(data.user);
        // Clear preview since the global state photo URL will now be valid
        setPreview(null);
      }
    } catch (error) {
      console.error('Error in photo upload handler:', error);
      setPreview(null); // Revert preview on error
    }
  }

  useEffect(() => {
    if (token && user?._id) {
      fetchMyPosts()
    }
  }, [token, user])

  return (
    <div className="bg-[#f0f2f5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-6">

          {/* Left Sidebar */}
          <aside className="w-full lg:w-72 shrink-0">
            <div className="lg:sticky lg:top-20 py-4 lg:py-6">
              <SideBar />
            </div>
          </aside>

          <main className="flex-1 max-w-2xl mx-auto space-y-5 py-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-6">
              <div className="h-32 bg-linear-to-r from-blue-400 to-[#1877f2]"></div>
              <div className="px-6 pb-6 text-center">
                <div className="relative w-32 h-32 mx-auto -mt-16 mb-2 group">
                  <img
                    src={preview || user?.photo || 'https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/default-profile.png'}
                    alt={user?.name}
                    className="w-full h-full rounded-full object-cover border-4 border-white shadow-md transition-all group-hover:brightness-90"
                  />
                  <label className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity text-white">
                    <div className="flex flex-col items-center">
                      <FaCamera className="text-xl mb-1" />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Change</span>
                    </div>
                    <input
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                    />
                  </label>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <h1 className="text-2xl font-bold text-gray-900">{user?.name}</h1>
                  <button className="text-gray-400 hover:text-blue-600 transition-colors">
                    <FaPencilAlt className="text-sm" />
                  </button>
                </div>
                <p className="text-gray-500 font-medium">@{user?.name?.replace(/\s+/g, '').toLowerCase()}</p>
                <div className="flex justify-center gap-8 mt-4 pt-4 border-t border-gray-100">
                  <div className="text-center">
                    <span className="block text-xl font-bold text-[#1877f2]">{posts.length}</span>
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Posts</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-800 px-1 mb-4">
                {posts.length > 0 ? "Your Posts" : "You have not posted yet."}
              </h2>
              {loading ? (
                <div className="flex justify-center py-10">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#1877f2]"></div>
                </div>
              ) : posts.length > 0 ? (
                posts.map((post) => (
                  <PostCard
                    key={post._id}
                    post={post}
                    token={token}
                    user={user}
                    refreshFeed={fetchMyPosts}
                  />
                ))
              ) : (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-10 text-center text-gray-500">
                  You haven't published anything yet.
                </div>
              )}
            </div>
          </main>

          <aside className="hidden lg:block w-80 shrink-0">
            <div className="sticky top-20 py-6">
              <FriendReq />
            </div>
          </aside>

        </div>
      </div>
    </div>
  )
}
