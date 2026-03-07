import React, { useContext, useState } from 'react'
import { AuthContext } from '../../Components/context/AuthContext'
import SideBar from '../../Components/SideBar/SideBar'
import FriendReq from '../../Components/FriendReq/FriendReq'
import { FaLock, FaKey } from 'react-icons/fa'
import { toast } from 'react-toastify'
import { changePassword } from '../../services/authServises'

export default function Settings() {
    const { token } = useContext(AuthContext)
    const [formData, setFormData] = useState({
        password: '',
        newPassword: '',
        confirmPassword: ''
    })
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (formData.newPassword !== formData.confirmPassword) {
            toast.error('New passwords do not match!')
            return
        }

        setLoading(true)
        try {
            const { data } = await changePassword({
                password: formData.password,
                newPassword: formData.newPassword
            }, token)

            if (data.message === 'success') {
                toast.success('Password updated successfully!')
                setFormData({ password: '', newPassword: '', confirmPassword: '' })
            }
        } catch (error) {
            console.error('Error changing password:', error)
            toast.error(error.response?.data?.message || 'Failed to update password')
        } finally {
            setLoading(false)
        }
    }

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
                    <main className="flex-1 max-w-2xl mx-auto py-6">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                            <div className="p-8">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                                        <FaKey className="text-[#1877f2] text-xl" />
                                    </div>
                                    <div>
                                        <h1 className="text-2xl font-bold text-gray-900 leading-none">Change Password</h1>
                                        <p className="text-gray-500 text-sm mt-1">Keep your account secure by using a strong password.</p>
                                    </div>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-800 mb-2">Current password</label>
                                        <input
                                            type="password"
                                            required
                                            placeholder="Enter current password"
                                            className="w-full bg-[#f8f9fa] border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-gray-400 font-medium"
                                            value={formData.password}
                                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-gray-800 mb-2">New password</label>
                                        <input
                                            type="password"
                                            required
                                            placeholder="Enter new password"
                                            className="w-full bg-[#f8f9fa] border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-gray-400 font-medium"
                                            value={formData.newPassword}
                                            onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                                        />
                                        <p className="text-[11px] text-gray-500 mt-2 pl-1">
                                            At least 8 characters with uppercase, lowercase, number, and special character.
                                        </p>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-gray-800 mb-2">Confirm new password</label>
                                        <input
                                            type="password"
                                            required
                                            placeholder="Re-enter new password"
                                            className="w-full bg-[#f8f9fa] border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-gray-400 font-medium"
                                            value={formData.confirmPassword}
                                            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className={`w-full py-3.5 rounded-xl font-bold text-[15px] transition-all shadow-sm ${loading
                                            ? 'bg-blue-300 cursor-not-allowed text-white'
                                            : 'bg-[#1877f2] hover:bg-blue-600 text-white active:scale-[0.99] shadow-md hover:shadow-lg'
                                            }`}
                                    >
                                        {loading ? 'Updating...' : 'Update password'}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </main>

                    {/* Right Sidebar */}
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
