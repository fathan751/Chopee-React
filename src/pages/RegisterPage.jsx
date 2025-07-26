import axios from "axios"
import { useState } from "react"
import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"


const RegisterPage = () => {

    const [username,setUsername] = useState("")
    const [password,setPassword] = useState("")
    const [confirmPass,setConfirmPass] = useState("")
    const [showToast,setShowToast] = useState(false)
    const [toastMessage, setToastMessage] = useState("");
    const [toastType, setToastType] = useState("success")   

    const navigate = useNavigate()


    const showToastMessage = (message, type = "success") => {
    setToastMessage(message);
    setToastType(type);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
};

    const handleUsername = (e) => {
        setUsername(e.target.value)
    }

    const handlePassword = (e) => {
        setPassword(e.target.value)
    }
    
    const handleConfirmPassword = (e) => {
        setConfirmPass(e.target.value)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if(password !== confirmPass){
        setToastMessage("Password tidak cocok!");
        setToastType("error");
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
        return;
        }

        const payload = {
            email:username,
            password:password,
        }

        try {
            const res = await axios.post("https://reqres.in/api/register",payload,{
            headers: {
                "Content-Type" : "application/json",
                "x-api-key" : "reqres-free-v1"
            }})
            console.log(res);
            showToastMessage("Registrasi berhasil!","success")
            setTimeout(()=>{
                navigate('/login')
            },3000)
        } catch (err) {
            console.log(err.response?.data);
        setToastMessage(err.response?.data?.error || "Registrasi gagal!");
        setToastType("error");
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
        }

        
    }

    return(

        <div className="bg-[#E6F3FF] w-screen h-screen flex ">

            <div className="w-[35%]">
                <img className="h-screen object-cover " src="img/Register.jpg"/>
            </div>

            <div className="bg-white w-[65%]  z-40">

                <div className="mx-[150px] flex justify-center">

                    <div className="w-[400px]  lg:w-[600px] flex flex-col lg:items-center">
                        <h1 className="text-center font-[poppins] font-bold mt-30 text-4xl mb-15">Register Your Account</h1>

                        <form onSubmit={handleSubmit} className="flex flex-col lg:items-center">
                        <p className=" text-[20px] font-[poppins] text-[#B0BAC3] self-start">Email</p>
                        <input onChange={handleUsername} autoComplete="email" type="email" className="bg-[#DDE2E7] rounded-2xl lg:w-[600px] h-[50px] pl-10 mb-10" placeholder="Enter Your Full Name here"></input>

                        <p className="  text-[20px] font-[poppins] text-[#B0BAC3] self-start">Password</p>
                        <input onChange={handlePassword} autoComplete="current-password" type="password" className="bg-[#DDE2E7] rounded-2xl lg:w-[600px] h-[50px] pl-10 mb-10" placeholder="Enter Your Password here"></input>

                        <p className="text-[20px] font-[poppins] text-[#B0BAC3] self-start">Confirm Password</p>
                        <input onChange={handleConfirmPassword} autoComplete="current-password" type="password" className="bg-[#DDE2E7] rounded-2xl lg:w-[600px] h-[50px] pl-10" placeholder="Enter Your Password here"></input>

                        <div className="flex gap-20 lg:gap-80 text-[13px] mt-3">
                            <div>
                                <input type="checkbox"/>
                                <span className="ml-1">Remember me</span>
                            </div>
                        
                            <Link to='/register'>
                            <span>Forgot Password ?</span>
                            </Link>
                        </div>

                        <button disabled={showToast} type="submit" className="bg-[#F9ED32] w-[300px] h-[50px] rounded-xl mt-10 ">Register</button>

                        </form>


                        <h1 className="mt-5 mb-5 text-[26px] font-[poppins] text-[#B0BAC3]">- Or -</h1>

                        <div className="border-1 rounded-xl border-[#7C838A] flex items-center px-2">
                        <img src="/img/Google.png"/>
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


            
        </div>
    )
}

export default RegisterPage