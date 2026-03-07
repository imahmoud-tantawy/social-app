// import React from 'react'
// import { NavLink } from 'react-router'
// import {
//   FaHome,
//   FaUserFriends,
//   FaUsers,
//   FaBookmark,
//   FaStore,
//   FaFlag,
//   FaStar,
// } from 'react-icons/fa'

// const navItems = [
//   { to: '/', icon: FaHome, label: 'Feed', iconBg: 'bg-blue-100', iconColor: 'text-blue-600' },
//   { to: '/profile', icon: FaUserFriends, label: 'My Posts', iconBg: 'bg-green-100', iconColor: 'text-green-600' },
//   { to: '/community', icon: FaUsers, label: 'Community', iconBg: 'bg-orange-100', iconColor: 'text-orange-600' },
//   { to: '/saved', icon: FaBookmark, label: 'Saved', iconBg: 'bg-purple-100', iconColor: 'text-purple-600' },
// ]

// export default function SideBar() {
//   return (
//     <aside className="sticky top-20 bg-white rounded-xl shadow-sm border border-gray-200 p-2 flex flex-col">
//       <nav className="flex flex-col gap-1">
//         {navItems.map(({ to, icon: Icon, label, iconBg, iconColor }) => (
//           <NavLink
//             key={to}
//             to={to}
//             end={to === "/"}
//             className={({ isActive }) =>
//               `flex items-center gap-3 px-3 py-2.5 rounded-xl no-underline transition-all ${isActive
//                 ? 'bg-[#e7f3ff] text-[#1877f2]'
//                 : 'text-[#050505] hover:bg-gray-100'
//               }`
//             }
//           >
//             <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${iconBg} ${iconColor}`}>
//               <Icon className="text-lg" />
//             </div>
//             <span className="font-semibold text-[15px]">{label}</span>
//           </NavLink>
//         ))}
//       </nav>
//     </aside>
//   )
// }


import React from 'react';
import { NavLink } from 'react-router';
import {
  FaHome,
  FaUserFriends,
  FaUsers,
  FaBookmark
} from 'react-icons/fa';

const navItems = [
  { to: '/', icon: FaHome, label: 'Feed', iconBg: 'bg-blue-100', iconColor: 'text-blue-600' },
  { to: '/profile', icon: FaUserFriends, label: 'My Posts', iconBg: 'bg-green-100', iconColor: 'text-green-600' },
  { to: '/community', icon: FaUsers, label: 'Community', iconBg: 'bg-orange-100', iconColor: 'text-orange-600' },
  { to: '/saved', icon: FaBookmark, label: 'Saved', iconBg: 'bg-purple-100', iconColor: 'text-purple-600' },
];

export default function SideBar() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-2 flex flex-col w-full overflow-hidden">
      <nav className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-x-visible no-scrollbar pb-1 lg:pb-0">
        {navItems.map(({ to, icon: Icon, label, iconBg, iconColor }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-xl no-underline transition-all min-w-max lg:min-w-0 ${isActive
                ? 'bg-[#e7f3ff] text-[#1877f2]'
                : 'text-[#050505] hover:bg-gray-100'
              }`
            }
          >
            <div className={`w-8 h-8 lg:w-9 lg:h-9 rounded-full flex items-center justify-center shrink-0 ${iconBg} ${iconColor}`}>
              <Icon className="text-base lg:text-lg" />
            </div>
            <span className="font-semibold text-[14px] lg:text-[15px] whitespace-nowrap">{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}