import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../../Components/context/AuthContext";
import SideBar from "../../Components/SideBar/SideBar";
import FriendReq from "../../Components/FriendReq/FriendReq";
import PostCard from "../../Components/PostCard/PostCard";
import { toast } from "react-toastify";
import { FaImage, FaSmile, FaPaperPlane, FaGlobeAmericas } from 'react-icons/fa';

export default function NewsFeed() {
  const { token, user } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Create Post State
  const [newPostBody, setNewPostBody] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [isPosting, setIsPosting] = useState(false);

  const fetchPosts = async () => {
    if (!token) return;
    try {
      // Using the followed posts feed as it's more relevant for a "news feed"
      const { data } = await axios.get('https://route-posts.routemisr.com/posts/feed?limit=20&only=following', {
        headers: { authorization: `Bearer ${token}` }
      });
      if (data.message === 'success') {
        setPosts(data.posts || []);
      }
    } catch (error) {
      console.error('Error fetching feed:', error);
      toast.error('Failed to load your feed');
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePost = async () => {
    if (!newPostBody.trim() && !selectedImage) return;

    setIsPosting(true);
    const formData = new FormData();
    if (newPostBody) formData.append('body', newPostBody);
    if (selectedImage) formData.append('image', selectedImage);

    try {
      const { data } = await axios.post('https://route-posts.routemisr.com/posts', formData, {
        headers: { authorization: `Bearer ${token}` }
      });
      if (data.message === 'success') {
        toast.success('Post created successfully!');
        setNewPostBody('');
        setSelectedImage(null);
        fetchPosts(); // Refresh feed
      }
    } catch (error) {
      console.error('Error creating post:', error);
      toast.error('Failed to create post');
    } finally {
      setIsPosting(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [token]);

  return (
    <div className="bg-[#f0f2f5] min-h-screen pt-1">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-6">

          {/* Left Sidebar */}
          <aside className="w-full lg:w-72 shrink-0">
            <div className="lg:sticky lg:top-20 py-4 lg:py-6">
              <SideBar />
            </div>
          </aside>

          {/* Middle Content - Main */}
          <main className="flex-1 max-w-2xl mx-auto space-y-5 py-6">

            {/* Create Post Box */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-5">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={user?.photo || 'https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/default-profile.png'}
                  alt="User"
                  className="w-10 h-10 rounded-full object-cover border border-gray-100"
                />
                <div>
                  <h3 className="font-bold text-[15px] text-[#050505]">{user?.name || 'User'}</h3>
                  <button className="flex items-center gap-1 bg-[#f0f2f5] px-2 py-0.5 rounded text-[11px] font-bold text-gray-600 mt-0.5">
                    <FaGlobeAmericas />
                    <span>Public</span>
                    <span className="text-[10px] ml-0.5">▼</span>
                  </button>
                </div>
              </div>

              <textarea
                value={newPostBody}
                onChange={(e) => setNewPostBody(e.target.value)}
                placeholder={`What's on your mind, ${user?.name?.split(' ')[0] || 'friend'}?`}
                className="w-full min-h-25 border-none focus:ring-0 text-lg text-gray-700 placeholder:text-gray-400 resize-none outline-none mb-2"
              />

              {selectedImage && (
                <div className="relative mb-4 rounded-xl overflow-hidden group">
                  <img
                    src={URL.createObjectURL(selectedImage)}
                    alt="Preview"
                    className="w-full h-64 object-cover"
                  />
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="absolute top-2 right-2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-all font-bold"
                  >
                    ✕
                  </button>
                </div>
              )}

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-xl transition-all cursor-pointer">
                    <FaImage className="text-green-500 text-xl" />
                    <span className="font-semibold text-[15px]">Photo/video</span>
                    <input
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={(e) => setSelectedImage(e.target.files[0])}
                    />
                  </label>
                  <button className="flex items-center gap-2 text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-xl transition-all cursor-pointer">
                    <FaSmile className="text-yellow-500 text-xl" />
                    <span className="font-semibold text-[15px]">Feeling/activity</span>
                  </button>
                </div>
                <button
                  onClick={handleCreatePost}
                  disabled={isPosting || (!newPostBody.trim() && !selectedImage)}
                  className={`bg-[#1877f2] hover:bg-[#166fe5] text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 shadow-sm transition-all ${isPosting ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  {isPosting ? 'Posting...' : 'Post'}
                  <FaPaperPlane className="text-sm" />
                </button>
              </div>
            </div>

            {/* Posts List */}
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
                  refreshFeed={fetchPosts}
                />
              ))
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-10 text-center text-gray-500">
                No posts found. Follow some friends to see their posts!
              </div>
            )}
          </main>

          {/* Right Sidebar - Sticky */}
          <aside className="hidden lg:block w-80 shrink-0">
            <div className="sticky top-20 py-6">
              <FriendReq />
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}