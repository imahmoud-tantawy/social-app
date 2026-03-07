import * as z from "zod";





export const regSchema = z.object({
    name: z.string().nonempty("Name is Required").min(3, "Name Not less Than 3 Chars").max(15, "Name Not More Than 15 Chars"),
    email: z.string().nonempty("Email is Required").email("Email is not valid"),
    password: z.string().nonempty("Password is Required").min(4, "Name Not less Than 4 Chars").max(11, "Name Not More Than 11 Chars"),
    rePassword: z.string().nonempty("rePassword is Required"),
    dateOfBirth: z.string().nonempty("date Of Birth is Required").refine((data) => {
        let currentYear = new Date().getFullYear();
        let ageYear = new Date(data).getFullYear();
        let age = currentYear - ageYear;
        return age >= 18
    }, "Age is not allowed beacase less than 18 years old"),
    gender: z.string().nonempty("Gender is Required")



}).refine((data) => data.password === data.rePassword, {
    path: ["rePassword"],
    message: "password not match"
})




export const logSchema = z.object({
    email: z.string().nonempty("Email is Required").email("Email is not valid"),
    password: z.string().nonempty("Password is Required").min(4, "Name Not less Than 4 Chars").max(11, "Name Not More Than 11 Chars"),


});