import React, { useContext } from 'react'
import { Input } from "@heroui/react";
import { Select, SelectItem } from "@heroui/react";
import { Button } from "@heroui/react";
import { Link, useNavigate } from 'react-router';
import { FaEyeSlash } from "react-icons/fa";
import { Alert } from "@heroui/react";

import { useForm, Controller } from "react-hook-form"
import { zodResolver } from '@hookform/resolvers/zod';
import { logSchema } from '../../../Lib/validationSchemas/authSchema';
import { FaEye } from "react-icons/fa";
import { useState } from 'react';
import { loginUser } from '../../../services/authServises';
import { toast } from 'react-toastify';
import AuthContextProvider, { AuthContext } from '../../../Components/context/AuthContext';




export default function Login() {


  const [showPassword, setshowPassword] = useState(false)
  const [successMessage, setsuccessMessage] = useState("")
  const [errorMessage, setErrorMessage] = useState("")
  const navigate = useNavigate("")
  let { setToken } = useContext(AuthContext);

  let { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    mode: "onChange",
    resolver: zodResolver(logSchema),
    defaultValues: {
      email: "",
      password: ""
    }
  });
  async function onSubmit(data) {
    console.log(data);
    console.log(data, "form login");

    setErrorMessage("");
    setsuccessMessage("");
    try {
      let response = await loginUser(data);
      console.log(response, "login response");
      //save to local storage
      localStorage.setItem("userToken", response.data.data.token)
      //save inside Authcontext
      setToken(response.data.data.token)
      toast.success(response.message);
      setsuccessMessage(response.message);
      // navigate("/")
    } catch (error) {
      toast.error(error.response.data.message || error.message || error.response.message)
      setErrorMessage(error.response.data.message || error.message || error.response.message)
      console.log(error.response.data.message || error.message || error.response.message);

    }

  }
  return (
    <>
      <form className='max-w-4xl mx-auto w-full rounded-2xl shadow-md border border-gray-200 p-8' onSubmit={handleSubmit(onSubmit)}>
        {successMessage && <Alert color={"success"} title={successMessage} />}
        {errorMessage && <Alert color={"danger"} title={errorMessage} />}

        <h2 className='text-3xl sm:text-3xl sm:my-10 my-2 font-bold'>Log in to Route Posts</h2>
        <p className='text-gray-400 my-2 font-bold'>Log in and continue your social journey.</p>

        <div className="form-body my-3">
          <Input isInvalid={errors.email} errorMessage={errors.email?.message} {...register("email")} label="Email" type="email" variant='bordered' className='pb-4' />
          <Input isInvalid={errors.password} errorMessage={errors.password?.message} {...register("password")} label="Password" type={showPassword ? "text" : "password"} variant='bordered' className='pb-4'
            endContent={showPassword ? <FaEyeSlash className='text-3xl cursor-pointer' onClick={() => setshowPassword(!showPassword)} /> : <FaEye className='text-3xl cursor-pointer' onClick={() => setshowPassword(!showPassword)} />} />
          <div className="flex items-center justify-between gap-3">


          </div>
          <Button isLoading={isSubmitting} type="submit" color="primary" className='w-full'>Login</Button>
        </div>
        <p className='text-center text-2xl font-bold'>Already Have an Acount


          <Link className='text-blue-500 text-2xl font-bold' to="/register"> Register </Link>
        </p>

      </form>
    </>
  )
}
