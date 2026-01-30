import { useState } from "react";
import React from "react";
import '../App.css'
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const LoginPage = () => {

    const [showToast,setShowToast] = useState(false)
    const [toastMessage,setToastMessage] = useState('')
    const [toastType,setToastType] = useState('success')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [showidpass,setShowidpass] = useState(false)

    const navigate = useNavigate()

    const [username,setUsername] = useState("")
    const [password,setPassword] = useState("")

    const showToastMessage = (message, type='success') => {
        setToastMessage(message)
        setToastType(type)
        setShowToast(true)
        setTimeout(() => setShowToast(false),3000)
    }

    const changeUsername = (e) => {
        setUsername(e.target.value)
    }

    const changePassword = (e) => {
        setPassword(e.target.value)
    }

    const handleSubmit = async (e) => {
        setIsSubmitting(true)
        e.preventDefault()
        const payload ={
            username:username,
            password:password
        }

        try {
            const res = await axios.post("https://dummyjson.com/auth/login",payload,{
            headers: {
                "Content-Type": "application/json"
                }
            })
            console.log(res);
            const token = res.data.token
            localStorage.setItem("token",token)
            console.log("Token berhasil Disimpan",token);
            showToastMessage("Login Berhasil","success")
            setTimeout(() => {
                navigate('/')
            },2000)

        } catch (err) {
            console.log(err);
            console.log(err.response.data);
            setToastMessage(err.response?.data?.error || "Login gagal")
            setToastType("error")
            setShowToast(true)
            setTimeout(() => {
                setShowToast(false)
            },2000)
        } finally{
            setIsSubmitting(false)
        }

    }

    return(

        <div className="bg-[#E6F3FF] w-screen h-screen flex ">

            <div className="w-[35%] lg:hidden">
                <img className="h-screen object-cover" src="img/Register.webp" alt="register"/>
            </div>
            <div className="bg-[#efefef] w-[35%] lg:block relative hidden">
                <img src="/img/BlobsVector.webp" alt="blobs" className="lg:w-fit  absolute lg:top-35 left-5 z-0"/>
                <img src="/img/BlobsVector-1.webp" alt="blobs-1" className="lg:w-fit absolute lg:top-20 lg:left-40 z-10"/>
                <img src="/img/BlobsVector-2.webp" alt="blobs-2" className="lg:w-fit absolute left-2 bottom-20 lg:top-100 z-20"/>
                <img src="/img/MainImage.webp" rel="preload" as="image" alt="mainImg" className="lg:w-fit absolute z-30 lg:top-40 bottom-100 lg:left-30"/>
            </div>


            

            <div className="bg-white w-[65%] z-40">

                <div className="mx-[150px] flex justify-center">

                    <div className="w-[400px]  lg:w-[600px] flex flex-col lg:items-center">
                        <h1 className="text-center font-[poppins] font-bold mt-50 text-4xl mb-15">Login Your Account</h1>

                        <form onSubmit={handleSubmit} className="flex flex-col lg:items-center">
                            <p className=" text-[20px] font-[poppins] text-black self-start">Email</p>
                            <input onChange={changeUsername} autoComplete="text" type="text" className="bg-[#DDE2E7] rounded-2xl lg:w-[600px] h-[50px] pl-10 mb-10" placeholder="Enter Your Full Name here"></input>

                            <p className="  text-[20px] font-[poppins] text-black self-start">Password</p>
                            <input onChange={changePassword} autoComplete="current-password" type="password" className="bg-[#DDE2E7] rounded-2xl lg:w-[600px] h-[50px] pl-10" placeholder="Enter Your Password here"></input>

                            <div className="flex gap-20 lg:gap-80 text-[13px] mt-5">
                                <div>
                                    <label>
                                      <input type="checkbox" />
                                      Remember me
                                    </label>

                                </div>

                                <Link to=''>
                                <span>Forgot Password ?</span>
                                </Link>
                            </div>

                            <button disabled={isSubmitting} type="submit" className="bg-[#F9ED32] hover:cursor-pointer w-[300px] h-[50px] rounded-xl mt-10">{isSubmitting?"Loggin in...":"Login"}</button>

                        </form>

                        

                        <div className="mt-10 flex gap-1">
                            <p>Don't have account?</p> <Link to='/register' rel="preload"><span className="font-bold">Register</span></Link>
                        </div>

                        <h1 className="mt-5 mb-5 text-[26px] font-[poppins] text-black">- Or -</h1>

                        <div className="border-1 rounded-xl border-[#7C838A] flex items-center px-2">
                        <img src="/img/Google.png" alt="google"/>
                        <p>Sign up with google</p>
                        </div>
                    </div>
                    


                </div>
                
                
            </div>
            
            {showToast && (
  <div className={`fixed bottom-5 right-5 z-50 px-5 py-3 rounded-lg shadow-md ${
    toastType === 'success' ? 'bg-green-500' : 'bg-red-500'
  } text-white`}>
    <span>{toastMessage}</span>
  </div>
)}
  
            
            <div className={showidpass?"fixed bottom-10 right-5 rounded-4xl p-4 bg-emerald-300 font-bold text-normal z-40":"hidden"}>username: emilys <br/> pass: emilyspass </div>
            <button onClick={() => setShowidpass(!showidpass)} className={showidpass?"bg-amber-300 rounded-2xl w-10 fixed bottom-3 right-3 z-40":"fixed bottom-3 bg-amber-300 right-3 rounded-2xl font-bold text-xl z-40 p-2"}>{showidpass?"x":"Akun Login"}</button>
        </div>
            
    )
}

export default LoginPage