import React, { useContext } from 'react'
import { Input } from "@heroui/react";
import { Select, SelectItem } from "@heroui/react";
import { Button } from "@heroui/react";
import { Link, useNavigate } from 'react-router';
import { FaEyeSlash } from "react-icons/fa";
import { Alert } from "@heroui/react";

import { useForm, Controller } from "react-hook-form"
import { zodResolver } from '@hookform/resolvers/zod';
import { regSchema } from '../../../Lib/validationSchemas/authSchema';
import { FaEye } from "react-icons/fa";
import { useState } from 'react';
import { regisretUser } from '../../../services/authServises';
import { toast } from 'react-toastify';
import { AuthContext } from '../../../Components/context/AuthContext';




export default function Register() {


  const [showPassword, setshowPassword] = useState(false)
  const [showrePassword, setshowrePassword] = useState(false)
  const [successMessage, setsuccessMessage] = useState("")
  const [errorMessage, setErrorMessage] = useState("")
  const { setToken } = useContext(AuthContext);
  const navigate = useNavigate("")
  let { register, handleSubmit, control, formState: { errors, isSubmitting } } = useForm({
    mode: "onChange",
    resolver: zodResolver(regSchema),
    defaultValues: {
      name: "",
      username:"",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: ""
    }
  });
  async function onSubmit(data) {
    console.log(data, "data form");

    setErrorMessage("");
    setsuccessMessage("");
    try {
      let response = await regisretUser(data);
      console.log(response, "login response");
      //save to local storage
      localStorage.setItem("userToken", response.data.data.token)
      console.log(response.data.data.token);

      //save inside Authcontext
      setToken(response.data.token)
      toast.success(response.message);
      setsuccessMessage(response.message);
      navigate("/login")
    } catch (error) {
      toast.error(error.response.data.message || error.message || error.response.message)
      setErrorMessage(error.response.data.message || error.message || error.response.message)
      console.log(error.response.data.message || error.message || error.response.message);
      console.log(error);

    }


  }
  return (
    <>
      <form className='max-w-4xl mx-auto w-full rounded-2xl shadow-md border border-gray-200 p-8' onSubmit={handleSubmit(onSubmit)}>
        {successMessage && <Alert color={"success"} title={successMessage} />}
        {errorMessage && <Alert color={"danger"} title={errorMessage} />}

        <h2 className='text-3xl sm:text-3xl sm:my-2 my-1 font-bold'>Create a new account</h2>
        <p className='text-gray-400 my-1 font-bold'>It is quick and easy.</p>

        <div className="form-body my-3">
          <Input isInvalid={errors.name} errorMessage={errors.name?.message} {...register("name", { required: "Name is Required", minLength: { value: 3, message: "Not Less Than Chars" }, maxLength: { value: 15, message: "More Than Chars" } })} label="Name" type="text" variant='bordered' className='pb-4' />
          <Input isInvalid={errors.username} errorMessage={errors.username?.message} {...register("username", {  minLength: { value: 3, message: "Not Less Than Chars" }, maxLength: { value: 15, message: "More Than Chars" } })} label="User Name" type="text" variant='bordered' className='pb-4' />
          <Input isInvalid={errors.email} errorMessage={errors.email?.message} {...register("email")} label="Email" type="email" variant='bordered' className='pb-4' />
          <Input endContent={showPassword ? <FaEyeSlash className='text-3xl cursor-pointer' onClick={() => setshowPassword(!showPassword)} /> : <FaEye className='text-3xl cursor-pointer' onClick={() => setshowPassword(!showPassword)} />} isInvalid={errors.password} errorMessage={errors.password?.message} {...register("password")} label="Password" type={showPassword ? "text" : "password"} variant='bordered' className='pb-4' />
          <Input endContent={showrePassword ? <FaEyeSlash className='text-3xl cursor-pointer' onClick={() => setshowrePassword(!showrePassword)} /> : <FaEye className='text-3xl cursor-pointer' onClick={() => setshowrePassword(!showrePassword)} />} isInvalid={errors.rePassword} errorMessage={errors.rePassword?.message} {...register("rePassword")} label="Re-password" type={showrePassword ? "text" : "password"} variant='bordered' className='pb-4' />

          <div className="flex items-center justify-between gap-3">
            <Controller name="dateOfBirth" control={control} render={({ field }) => (
              <Input isInvalid={errors.dateOfBirth} errorMessage={errors.dateOfBirth?.message} type='date' {...field} variant='bordered' className='pb-4' label="Birth date" />)} />
            <Controller name="gender" control={control} render={({ field }) => (
              <Select isInvalid={errors.gender} errorMessage={errors.gender?.message}{...field} variant='bordered' className='pb-4' placeholder="Select an gender">
                <SelectItem key="male" value="male">Male</SelectItem>
                <SelectItem key="female" value="female">Female</SelectItem>
              </Select>)} />
          </div>
          <Button isLoading={isSubmitting} type="submit" color="primary" className='w-full'>Register</Button>
        </div>
        <p className='text-center text-2xl font-bold'>Already Have an Acount


          <Link className='text-blue-500 text-2xl font-bold' to="/login"> login </Link>
        </p>

      </form>
    </>
  )
}
