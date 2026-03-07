import React, { useContext, useEffect } from 'react'
import { useNavigate } from 'react-router';
import { AuthContext } from '../context/AuthContext';

export default function AppProtectedRoutes({children}) {
 const navigate = useNavigate()

  const userToken = localStorage.getItem("userToken");
  let {token} = useContext(AuthContext)
  
  useEffect(()=>{
    if(!token || !userToken){
navigate("/login")
    }

  },[token , userToken])


  return children
}
