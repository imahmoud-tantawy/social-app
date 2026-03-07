import React, { useContext, useEffect } from 'react'
import { useNavigate } from 'react-router';
import { AuthContext } from '../context/AuthContext';

export default function AuthProtectedRoutes({children}) {
 const navigate = useNavigate()

  const userToken = localStorage.getItem("userToken");
let {token} = useContext(AuthContext)
  useEffect(()=>{
    if(token || userToken){
navigate("/")
    }

  },[token , userToken])


  return children
}
