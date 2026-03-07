import { useState } from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router'

import MainLayout from './Layouts/MainLayout/MainLayout'
import AuthLayout from './Layouts/AuthLayout/AuthLayout'
import NewsFeed from './pages/NewsFeed/NewsFeed'
import UserPosts from './pages/UserPosts/UserPosts'
import NotFound from './pages/NotFound/NotFound'
import Community from './pages/Community/Community'
import Login from './pages/Auth/Login/Login'
import Register from './pages/Auth/Register/Register'
import Notifications from './pages/Notifications/Notifications'
import Settings from './pages/Settings/Settings'
import AppProtectedRoutes from './Components/ProtectedRouted/AppProtectedRoutes'
import AuthProtectedRoutes from './Components/ProtectedRouted/AuthProtectedRoutes'

function App() {

  const routes = createBrowserRouter([
    {
      path: "/", element: <MainLayout />, children: [
        { index: true, element: <AppProtectedRoutes> <NewsFeed /> </AppProtectedRoutes> },
        { path: "profile", element: <AppProtectedRoutes> <UserPosts /> </AppProtectedRoutes> },
        { path: "community", element: <AppProtectedRoutes> <Community /> </AppProtectedRoutes> },
        { path: "notifications", element: <AppProtectedRoutes> <Notifications /> </AppProtectedRoutes> },
        { path: "settings", element: <AppProtectedRoutes> <Settings /> </AppProtectedRoutes> },
        { path: "*", element: <NotFound /> },

      ]
    },
    {
      path: "/", element: <AuthLayout />, children: [
        { path: "login", element: <AuthProtectedRoutes><Login /></AuthProtectedRoutes> },
        { path: "register", element: <AuthProtectedRoutes><Register /></AuthProtectedRoutes> },

      ]
    },

  ])
  return (
    <>
      <RouterProvider router={routes}></RouterProvider>
    </>
  )
}

export default App
