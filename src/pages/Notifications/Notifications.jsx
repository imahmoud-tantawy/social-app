import React from 'react'
import SideBar from '../../Components/SideBar/SideBar'
import FriendReq from '../../Components/FriendReq/FriendReq'
import { FaCheckCircle } from 'react-icons/fa'

export default function Notifications() {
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

                    {/* Main Content */}
                    <main className="flex-1 max-w-4xl mx-auto py-6">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                            <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                    <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
                                    <p className="text-gray-500 text-sm mt-1">Realtime updates for likes, comments, shares, and follows.</p>
                                </div>
                                <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors border border-gray-200 shadow-sm w-fit">
                                    <FaCheckCircle className="text-gray-400" />
                                    Mark all as read
                                </button>
                            </div>

                            <div className="p-6">
                                <div className="flex gap-2 mb-8">
                                    <button className="px-5 py-1.5 rounded-full text-sm font-bold bg-[#1877f2] text-white shadow-sm transition-all hover:bg-blue-600">
                                        All
                                    </button>
                                    <button className="px-5 py-1.5 rounded-full text-sm font-bold bg-[#f0f2f5] text-[#050505] hover:bg-gray-200 transition-all font-semibold">
                                        Unread
                                    </button>
                                </div>

                                <div className="bg-[#f8fafc] rounded-2xl border-2 border-dashed border-[#e2e8f0] py-20 px-6 text-center">
                                    <p className="text-[#64748b] font-medium text-lg">No notifications yet.</p>
                                </div>
                            </div>
                        </div>
                    </main>

                    {/* Friend Requests */}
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
