import React, { useContext, useState } from 'react'
import { NavLink } from 'react-router'
import { FaBell, FaUser } from "react-icons/fa";
import { MdHome } from "react-icons/md";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { AuthContext } from '../context/AuthContext';

export default function NavbarUi() {
  const { user, setToken } = useContext(AuthContext)
  const [isOpen, setIsOpen] = useState(false)

  function handelLogout() {
    localStorage.removeItem("userToken")
    setToken(null)
  }

  return (
    <nav className="bg-white border-b border-gray-200 fixed top-0 left-0 w-full h-20 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">

        <NavLink to="/" className="flex items-center gap-2 no-underline focus:outline-none">
          <div className="bg-[#003580] p-1.5 rounded-md">
            <span className="text-white font-bold text-xs">ROUTE</span>
          </div>
          <span className="text-[#050505] font-bold text-xl">Route Posts</span>
        </NavLink>

        <div className="flex items-center bg-[#f0f2f5] p-1.5 rounded-full border border-gray-200">

          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center gap-2 px-3 md:px-5 py-2 rounded-full font-semibold transition-colors ${isActive
                ? "bg-white text-[#1877f2] shadow-sm"
                : "text-gray-600 hover:bg-gray-200"
              }`
            }
          >
            <MdHome className="text-xl" />
            <span className="hidden md:inline">Feed</span>
          </NavLink>

          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `flex items-center gap-2 px-3 md:px-5 py-2 rounded-full font-semibold transition-colors ${isActive
                ? "bg-white text-[#1877f2] shadow-sm"
                : "text-gray-600 hover:bg-gray-200"
              }`
            }
          >
            <FaUser className="text-lg" />
            <span className="hidden md:inline">Profile</span>
          </NavLink>



          <NavLink
            to="/notifications"
            className={({ isActive }) =>
              `flex items-center gap-2 px-3 md:px-5 py-2 rounded-full font-semibold transition-colors ${isActive
                ? "bg-white text-[#1877f2] shadow-sm"
                : "text-gray-600 hover:bg-gray-200"
              }`
            }
          >
            <FaBell className="text-lg" />
            <span className="hidden md:inline">Notifications</span>
          </NavLink>
        </div>

        <div className="relative">
          <div
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 bg-[#f0f2f5] p-1 rounded-full pr-3 cursor-pointer hover:bg-gray-200 transition-all"
          >
            <img
              src={
                user?.photo ||
                "https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/default-profile.png"
              }
              alt="User"
              className="w-10 h-10 rounded-full border-2 border-white object-cover"
            />
            <span className="font-semibold text-sm text-gray-800">
              {user?.username || "User"}
            </span>
            <HiOutlineMenuAlt3 className="text-xl text-gray-500" />
          </div>

          {isOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-2xl shadow-lg py-2 z-50 overflow-hidden">
              <NavLink
                to="/profile"
                className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors font-medium no-underline"
                onClick={() => setIsOpen(false)}
              >
                👤 Profile
              </NavLink>

              <NavLink
                to="/settings"
                className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors font-medium no-underline"
                onClick={() => setIsOpen(false)}
              >
                ⚙️ Settings
              </NavLink>

              <button
                onClick={handelLogout}
                className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 font-medium transition-colors"
              >
                🚪 Logout
              </button>
            </div>
          )}
        </div>

      </div>
    </nav>
  )
}