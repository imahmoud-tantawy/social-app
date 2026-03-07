import React from 'react'
import { Outlet } from 'react-router'
import NavbarUi from '../../Components/Navbar/Navbar'
export default function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <NavbarUi />
      <main className="flex-1 pt-20">
        <Outlet />
      </main>
    </div>
  )
}
