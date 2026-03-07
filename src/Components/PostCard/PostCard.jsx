import React, { useState, useEffect } from "react";
import { FaThumbsUp, FaComment, FaShareAlt, FaGlobeAmericas, FaEllipsisH, FaPaperPlane, FaRegImage, FaSmile } from "react-icons/fa";
import { toast } from "react-toastify";
import { getAllComments, createComment } from "../../services/commentServises";
import { deletePost } from "../../services/postServices";
import { FaTrashAlt } from "react-icons/fa";
import axios from "axios";

export default function PostCard({ post, token, user, refreshFeed, id }) {
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState(post.comments || []);
  const [loadingComments, setLoadingComments] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [isAddingComment, setIsAddingComment] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const isOwner = post.user?._id === user?._id;


  useEffect(() => {
    const initFetch = async () => {
      if (post?._id) {
        try {
          const response = await getAllComments(post._id);
          setComments(response.data.comments || []);
        } catch (error) {
          console.error("Error fetching initial comments:", error);
        }
      }
    };
    initFetch();
  }, [post?._id]);

  const handleLike = async (postId) => {
    try {
      const { data } = await axios.put(
        `https://route-posts.routemisr.com/posts/${postId}/like`,
        {},
        { headers: { authorization: `Bearer ${token}` } }
      );
      if (data.message === "success") refreshFeed();
    } catch (error) {
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      const response = await deletePost(post._id, token);
      if (response.data.message === "success") {
        toast.success("Post deleted successfully!");
        refreshFeed();
      }
    } catch (error) {
      console.error("Error deleting post:", error);
      toast.error("Failed to delete post");
    }
  };

  const fetchComments = async () => {
    if (!showComments) {
      setLoadingComments(true);

      try {
        const response = await getAllComments(post._id);

        setComments(response.data.comments || []);

      } catch (error) {
        console.error("Error fetching comments:", error);
      } finally {
        setLoadingComments(false);
      }
    }

    setShowComments(!showComments);
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setIsAddingComment(true);
    try {
      // استدعاء الـ API لإضافة كومنت جديد
      const response = await createComment(post._id, newComment, token);
      // هنا createComment لازم يرجع object فيه message و comment الجديد
      if (response.data.message === "success") {
        setNewComment("");
        // تحديث قائمة الكومنتات
        const updatedComments = await getAllComments(post._id);
        setComments(updatedComments.data.comments || []);
        toast.success("Comment added!");
      }
    } catch (error) {
      console.error("Error adding comment:", error);
      toast.error("Failed to add comment");
    } finally {
      setIsAddingComment(false);
    }
  };
  const formatTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);
    if (isNaN(diffInSeconds)) return "...";
    if (diffInSeconds < 60) return "Just now";
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h`;
    return `${Math.floor(diffInSeconds / 86400)}d`;
  };

  if (!post) return null;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-5">
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={post.user?.photo || "https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/default-profile.png"}
            alt={post.user?.name}
            className="w-10 h-10 rounded-full object-cover border border-gray-100"
          />
          <div>
            <h4 className="font-bold text-[15px] text-[#050505]">{post.user?.name}</h4>
            <div className="flex items-center gap-1.5 text-gray-500 text-xs mt-0.5">
              <span className="font-medium">@{post.user?.name?.replace(/\s+/g, "").toLowerCase()}</span>
              <span>•</span>
              <span>{formatTime(post.createdAt)}</span>
              <span>•</span>
              <FaGlobeAmericas className="text-[10px]" />
            </div>
          </div>
        </div>
        <div className="relative">
          <button
            onClick={() => setShowOptions(!showOptions)}
            className="text-gray-400 hover:bg-gray-100 p-2 rounded-full transition-all"
          >
            <FaEllipsisH />
          </button>

          {showOptions && isOwner && (
            <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-100 rounded-xl shadow-lg py-1 z-50 overflow-hidden">
              <button
                onClick={() => {
                  handleDelete();
                  setShowOptions(false);
                }}
                className="w-full text-left px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors"
              >
                <FaTrashAlt className="text-xs" />
                Delete Post
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="px-4 pb-4">
        {post.body && <p className="text-[#050505] text-[15px] leading-relaxed whitespace-pre-wrap mb-3">{post.body}</p>}
        {post.image && (
          <div className="rounded-xl overflow-hidden border border-gray-100">
            <img src={post.image} alt="Post content" className="w-full max-h-125 object-cover" />
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="px-4 py-2 flex items-center justify-between border-t border-gray-50">
        <div className="flex items-center gap-4 text-gray-500 text-[13px]">
          <div className="flex items-center gap-1.5">
            <div className="bg-[#1877f2] p-1 rounded-full">
              <FaThumbsUp className="text-white text-[8px]" />
            </div>
            <span>{post.likes?.length || 0} likes</span>
          </div>
        </div>
        <div className="flex items-center gap-3 text-gray-500 text-[13px]">
          <button onClick={fetchComments} className="hover:underline">
            {comments.length} comments
          </button>
        </div>
      </div>

      {/* Actions */}
      <div className="px-2 py-1 flex items-center gap-1 border-t border-gray-100">
        <button
          onClick={() => handleLike(post._id)}
          className={`flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-100 rounded-lg font-semibold transition-all ${post.likes?.some((l) => l._id === user?._id) ? "text-[#1877f2]" : "text-gray-600"
            }`}
        >
          <FaThumbsUp className="text-lg" />
          <span>Like</span>
        </button>
        <button
          onClick={fetchComments}
          className={`flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-100 rounded-lg font-semibold transition-all ${showComments ? "text-[#1877f2]" : "text-gray-600"
            }`}
        >
          <FaComment className="text-lg" />
          <span>Comment</span>
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-100 rounded-lg text-gray-600 font-semibold transition-all">
          <FaShareAlt className="text-lg" />
          <span>Share</span>
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="px-4 py-3 bg-[#f8f9fa] border-t border-gray-100 space-y-4">
          {loadingComments ? (
            <div className="text-center py-4 animate-pulse text-xs text-gray-400">Loading comments...</div>
          ) : comments.length > 0 ? (
            comments.map((comment) => (
              <div key={comment._id} className="flex gap-2">
                <img
                  src={comment.commentCreator?.photo || "https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/default-profile.png"}
                  className="w-9 h-9 rounded-full border border-gray-100"
                  alt=""
                />
                <div className="flex-1 bg-[#f0f2f5] px-3 py-2 rounded-2xl">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h5 className="font-bold text-[13px]">{comment.commentCreator?.name}</h5>
                    <span className="text-gray-500 text-[12px]">@{comment.commentCreator?.name?.replace(/\s+/g, "").toLowerCase()}</span>
                    <span className="text-gray-500 text-[12px]">• {formatTime(comment.createdAt)}</span>
                  </div>
                  <p className="text-[14px] text-[#050505] mt-0.5">{comment.content}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-400 text-[13px] py-4">No comments yet. Be the first to comment!</p>
          )}

          {/* Add Comment Box */}
          <div className="mt-4 pt-3 border-t border-gray-200 flex gap-2 items-start">
            <img
              src={user?.photo || "https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/default-profile.png"}
              className="w-9 h-9 rounded-full"
              alt="Me"
            />
            <form onSubmit={handleAddComment} className="flex-1">
              <div className="bg-[#f0f2f5] rounded-2xl border border-gray-200 focus-within:border-gray-300 transition-all">
                <textarea
                  rows="1"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder={`Comment as ${user?.name || "User"}...`}
                  className="w-full bg-transparent border-none rounded-2xl px-4 py-2.5 text-[14px] outline-none resize-none min-h-11"
                  onInput={(e) => {
                    e.target.style.height = "auto";
                    e.target.style.height = e.target.scrollHeight + "px";
                  }}
                />
                <div className="flex items-center justify-between px-3 pb-2">
                  <div className="flex gap-2 text-gray-500">
                    <button type="button" className="p-1.5 hover:bg-gray-200 rounded-full transition-all">
                      <FaRegImage className="text-lg" />
                    </button>
                    <button type="button" className="p-1.5 hover:bg-gray-200 rounded-full transition-all">
                      <FaSmile className="text-lg" />
                    </button>
                  </div>
                  <button
                    type="submit"
                    disabled={!newComment.trim() || isAddingComment}
                    className={`p-2 rounded-full transition-all ${newComment.trim() ? "bg-[#1877f2] text-white shadow-md hover:bg-[#166fe5]" : "text-gray-300 cursor-not-allowed"
                      }`}
                  >
                    <FaPaperPlane className="text-sm" />
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}