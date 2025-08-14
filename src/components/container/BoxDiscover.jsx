import React from "react"
export default function BoxDiscover(props) {


    return (
        <div>

        {/* Kotak awal discover and book restaurants */}

        {/* mobile */}
        <section className="h-auto container-book mt-[67px] w-[100%]  py-[8px] mb-[16px] bg-[url(https://static.chope.co/static/mainwebsite5.0/img/home-beader-bg.png)] bg-cover bg-center shrink-0 lg:hidden">


            <div className=" m-[16px] bg-white rounded-lg min-h-[314px]">
                <h1 className="mx-[16px] pt-[16px] font-bold text-[20px] mb-[8px]">Discover and book restaurants</h1>

                <div className="mx-[16px]">
                     <input type="search" name="Discover" id="discover" className="bg-[#F7F8FA] w-[100%] h-[60px] rounded-lg p-[10px]" placeholder="Discover your next happy place"/>
                </div>
                <div className="mx-[16px]">
                     <input type="search" name="Discover" id="discover" className="bg-[#F7F8FA]  w-[100%] h-[60px] mt-[4px] rounded-lg p-[10px]" placeholder="Guests"/>
                </div>

                <div className="grid grid-cols-2 gap-[4px] mx-[16px] mt-[4px]">
                    <div><input type="search" className="w-[100%] h-[60px] bg-[#F7F8FA] rounded-lg p-[10px]" placeholder="Date"/></div>
                    <div><input type="search" className="w-[100%] h-[60px] bg-[#F7F8FA] rounded-lg p-[10px]" placeholder="Time"/></div>
                </div>

                <div className="flex font-bold bg-[#FFCF01] m-[16px] h-[40px] justify-center items-center rounded-full gap-[5px] text-[14px]"> 
                    <img src="/img/search.png" alt="" className="w-[15px] h-[15px]"/>
                    Let's Go 
                </div>
                

            </div>
            
        </section>

        {/* laptop */}
        <section className="bg-[url(https://static.chope.co/static/mainwebsite5.0/img/home-beader-bg.png)] w-full  hidden lg:block mt-[135px] pb-[8px] mb-[16px]">
            <div className="pt-[40px] mx-[80px] min-h-[200px] ">
                <h1 className="leading-[40px] text-[32px] font-bold">Discover and book restaurants</h1>
                
                <div className="bg-white rounded-full h-[64px] mt-[24px] flex items-center justify-evenly">

                    <div className="pl-[32px] w-[848px]"><input type="search" name="" id="" placeholder="Discover your next happy place" className="w-full py-[10px]"/></div>
                    <span className="w-[2px] h-full bg-[#efefef]"></span>
                    <div className="min-w-[162px]"><input type="search" name="" id="" placeholder="Guests" className="pl-[16px] py-[10px]"/></div>
                    <span className="w-[2px] h-full bg-[#efefef]"></span>
                    <div className="min-w-[162px]"><input type="search" name="" id="" placeholder="Date" className="pl-[16px] py-[10px]"/></div>
                    <span className="w-[2px] h-full bg-[#efefef]"></span>
                    <div className="min-w-[162px]"><input type="search" name="" id="" placeholder="Time" className="pl-[16px] py-[10px]"/></div>
                    <span className="w-[2px] h-full bg-[#efefef]"></span>
                    <div className="bg-[#FFCF01] rounded-full h-[40px] mr-[16px] ml-[8px] p-[8px] flex items-center font-bold text-[14px] cursor-pointer"><img src='/img/search.png' alt="" className="w-[20px] h-[20px]"/> <span className="ml-[4px] text-nowrap ">Lets Go</span></div>

                </div>

            </div>
        </section>
        {/* akhir */}

        </div>
    )
}