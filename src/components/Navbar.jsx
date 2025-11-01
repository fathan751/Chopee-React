import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"
import React from "react";


const Navbar = () =>{
    const navigate = useNavigate()

    const token = localStorage.getItem("token")

    const handleLogout = () => {
        localStorage.removeItem('token')
        navigate('/login')
    }

    return (
         <div>

        <header>


        <nav className="w-[100%] h-[65px] lg:h-[135px] fixed bg-white top-[0px] shadow-2xs z-10">

            <div className="nav-1 flex mx-[16px]  justify-between lg:mx-[0px] h-auto">
                <div className="pt-[20px] lg:pl-[32px] lg:h-[45px] flex">
                    <a href="/"><img src="https://static.chope.co/static/mainwebsite5.0/img/Chope-with-Grab_Logo-Horizontal.png?date=20250617" alt="Logo Chopee" className="w-[125.58px] h-[25px] lg:h-[45px] lg:w-full"/> </a>

                    <img src="https://static.chope.co/static/mainwebsite5.0/img/Chevron-Down-Large.png?date=20250617" alt="arrow" className="w-[11px] h-[6px] lg:h-[12px] lg:w-[23px] self-center lg:relative top-[10px] ml-[12px] lg:ml-[17px]"/> 
                </div>
            
            {/* mobile saja (BUrger Menu) */}
                <div className="menu-toggle pt-[20px] mt-[5px] lg:hidden">
                    
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            {/* dekstop */}

           
                <Link to='/login' className={"w-[200px] h-[64px] mr-[28px] mt-[16px] hidden lg:block"}>
                    <p className={token?"hidden":"flex bg-[#F8D047] justify-center rounded-md text-[12px] font-bold h-[48px] items-center"}><img src="https://static.chope.co/static/mainwebsite5.0/img/login-pax.png?date=20250617" alt="" className="w-[18px] h-[18px]"/>Sign Up or Login</p>
                </Link>

                <button onClick={handleLogout} className={token?"w-[200px] mt-5 bg-[#F8D047] justify-center rounded-md text-[12px] font-bold h-[48px] items-center hover:cursor-pointer hidden lg:block":"hidden"}>Logout</button>
           
            
           
            
                
            
            </div>
            

            <div className="hidden lg:block  border-t border-[#efefef] opacity-[0.6]">
                <ul className="flex pl-[32px] items-center h-[50px] text-[#221558] text-[15px]">
                    <li className="px-[20px]">Restaurant Directory</li>
                    <li className="px-[20px]">Exclusive Discounts <img src="https://static.chope.co/static/mainwebsite5.0/img/Chevron-Down-Large.png?date=20250617" alt="" className="inline w-[10px] h-[6px]  ml-[7px]"/></li>
                    <li className="px-[20px]">Deals</li>
                    <li className="px-[20px]">Guides</li>
                    <li className="px-[20px]">Rewards</li>

                <select name="Region" id="Region" className="inline border absolute right-[32px] pr-[30px] pl-[12px] leading-[32px] text-[12px] rounded-sm border-[#6c6f95] min-w-[112px] min-h-[32px] box-content text-black">
                    <option value="Jakarta" className="text-black">Jakarta</option>
                    <option value="Bali" className="text-black">Bali</option>
                    <option value="Bangkok" className="text-black">Bangkok</option>
                    <option value="Singapore" className="text-black">Singapore</option>
                    <option value="Phuket" className="text-black">Phuket</option>
                </select>
                </ul>



            </div>

            
        </nav>


    </header>
        </div>
    )
}

export default Navbar