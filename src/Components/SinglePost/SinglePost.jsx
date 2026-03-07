import React, { useState } from 'react'
import axios from 'axios'
import { FaThumbsUp, FaComment, FaShareAlt, FaGlobeAmericas, FaEllipsisH, FaPaperPlane } from 'react-icons/fa'
import { toast } from 'react-toastify'

export default function SinglePost({ post, token, user, refreshFeed }) {
    const [showComments, setShowComments] = useState(false)
    const [comments, setComments] = useState([])
    const [loadingComments, setLoadingComments] = useState(false)
    const [newComment, setNewComment] = useState('')
    const [isAddingComment, setIsAddingComment] = useState(false)

    const handleLike = async (postId) => {
        try {
            const { data } = await axios.put(`https://route-posts.routemisr.com/posts/${postId}/like`, {}, {
                headers: { authorization: `Bearer ${token}` }
            })
            if (data.message === 'success') {
                refreshFeed()
            }
        } catch (error) {
            console.error('Error liking post:', error)
        }
    }

    const fetchComments = async () => {
        if (!showComments) {
            setLoadingComments(true)
            try {
                const { data } = await axios.get(`https://route-posts.routemisr.com/posts/${post._id}/comments`, {
                    headers: { authorization: `Bearer ${token}` }
                })
                setComments(data.comments || [])
            } catch (error) {
                console.error('Error fetching comments:', error)
            } finally {
                setLoadingComments(false)
            }
        }
        setShowComments(!showComments)
    }

    const handleAddComment = async (e) => {
        e.preventDefault()
        if (!newComment.trim()) return

        setIsAddingComment(true)
        const formData = new FormData()
        formData.append('content', newComment)

        try {
            const { data } = await axios.post(`https://route-posts.routemisr.com/posts/${post._id}/comments`, formData, {
                headers: { authorization: `Bearer ${token}` }
            })
            if (data.message === 'success') {
                setNewComment('')
                // Fetch comments again
                const updated = await axios.get(`https://route-posts.routemisr.com/posts/${post._id}/comments`, {
                    headers: { authorization: `Bearer ${token}` }
                })
                setComments(updated.data.comments || [])
                toast.success('Comment added!')
            }
        } catch (error) {
            console.error('Error adding comment:', error)
            toast.error('Failed to add comment')
        } finally {
            setIsAddingComment(false)
        }
    }

    const formatTime = (dateString) => {
        const date = new Date(dateString)
        const now = new Date()
        const diffInSeconds = Math.floor((now - date) / 1000)
        if (isNaN(diffInSeconds)) return '...'
        if (diffInSeconds < 60) return 'Just now'
        if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m`
        if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h`
        return `${Math.floor(diffInSeconds / 86400)}d`
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            {/* Header */}
            <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <img
                        src={post.user?.photo || 'https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/default-profile.png'}
                        alt={post.user?.name}
                        className="w-10 h-10 rounded-full object-cover border border-gray-100"
                    />
                    <div>
                        <h4 className="font-bold text-[15px] text-[#050505]">{post.user?.name}</h4>
                        <div className="flex items-center gap-1.5 text-gray-500 text-xs mt-0.5">
                            <span className="font-medium">@{post.user?.name?.replace(/\s+/g, '').toLowerCase()}</span>
                            <span>•</span>
                            <span>{formatTime(post.createdAt)}</span>
                            <span>•</span>
                            <FaGlobeAmericas className="text-[10px]" />
                        </div>
                    </div>
                </div>
                <button className="text-gray-400 hover:bg-gray-100 p-2 rounded-full transition-all">
                    <FaEllipsisH />
                </button>
            </div>

            {/* Content */}
            <div className="px-4 pb-4">
                {post.body && (
                    <p className="text-[#050505] text-[15px] leading-relaxed whitespace-pre-wrap mb-3">
                        {post.body}
                    </p>
                )}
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
                        <span>{(post?.likes?.length || 0)} likes</span>
                    </div>
                </div>
                <div className="flex items-center gap-3 text-gray-500 text-[13px]">
                    <button onClick={fetchComments} className="hover:underline">
                        {(post?.comments?.length || 0)} comments
                    </button>
                </div>
            </div>

            {/* Actions */}
            <div className="px-2 py-1 flex items-center gap-1 border-t border-gray-100">
                <button
                    onClick={() => handleLike(post._id)}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-100 rounded-lg font-semibold transition-all ${post.likes?.some(l => l._id === user?._id) ? 'text-[#1877f2]' : 'text-gray-600'}`}
                >
                    <FaThumbsUp className="text-lg" />
                    <span>Like</span>
                </button>
                <button
                    onClick={fetchComments}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-100 rounded-lg font-semibold transition-all ${showComments ? 'text-[#1877f2]' : 'text-gray-600'}`}
                >
                    <FaComment className="text-lg" />
                    <span>Comment</span>
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-100 rounded-lg text-gray-600 font-semibold transition-all">
                    <FaShareAlt className="text-lg" />
                    <span>Share</span>
                </button>
            </div>

            {/* Comments View */}
            {showComments && (
                <div className="px-4 py-3 bg-[#f8f9fa] border-t border-gray-100 space-y-4">
                    <form onSubmit={handleAddComment} className="flex gap-2">
                        <img
                            src={user?.photo || 'https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/default-profile.png'}
                            className="w-8 h-8 rounded-full"
                            alt="Me"
                        />
                        <div className="flex-1 relative">
                            <input
                                type="text"
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                placeholder="Write a comment..."
                                className="w-full bg-[#f0f2f5] border-none rounded-2xl px-4 py-1.5 text-[13px] outline-none"
                            />
                            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1877f2]">
                                <FaPaperPlane className="text-xs" />
                            </button>
                        </div>
                    </form>

                    <div className="space-y-3">
                        {loadingComments ? (
                            <div className="text-center py-2 animate-pulse text-xs text-gray-400">Loading comments...</div>
                        ) : (
                            comments.map((comment) => (
                                <div key={comment._id} className="flex gap-2">
                                    <img src={comment.commentCreator?.photo} className="w-8 h-8 rounded-full" alt="" />
                                    <div className="bg-white p-2 rounded-xl shadow-sm border border-gray-100 max-w-[90%]">
                                        <h5 className="font-bold text-[12px]">{comment.commentCreator?.name}</h5>
                                        <p className="text-[13px] text-gray-700">{comment.content}</p>
                                    </div>
                                </div>
                            ))
                        )}
                        {!loadingComments && comments.length === 0 && (
                            <p className="text-center text-gray-400 text-[11px]">No comments yet.</p>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}
