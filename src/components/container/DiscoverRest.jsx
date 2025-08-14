import axios from "axios"
import CardNoStar from "../card/CardNoStar"
import React, { useEffect, useRef, useState } from "react"

export default function DiscoverRest() {

    const [data, setData] = useState([])
    const scrollRef = useRef()

    const fetchData = async () => {
        try {
            const res = await axios.get("/data/DiscoverRestauranData.json")
            console.log(res);
            setData(res.data)
        } catch (error) {
            console.log(error);
        }
    }

    const scrollLeft = () => {
        scrollRef.current.scrollBy({left:-500, behavior:"smooth"})
    }

    const scrollRight = () => {
        scrollRef.current.scrollBy({left:500,behavior:"smooth"})
    }

    useEffect(() => {
      fetchData()
    },[])
    return(
        <div>
            
        {/* isinya bagian putih */}
        {/* Discover Restaurants */}
        <section id="discover-container" className="pl-[24px] lg:pl-[80px] pt-[42px] min-h-[411.391px lg:min-h-[527.594px] m-[0px] box-content">
            <h1 className="text-[#10024A] font-bold text-[24px] lg:text-[36px] mb-[4px]">Discover restaurants</h1>
            <div className="absolute right-[54px] hidden lg:block">
                <button onClick={scrollLeft} className="text-2xl font-bold text-gray-700 hover:text-black">{'<'}</button>
                <button onClick={scrollRight} className="text-2xl font-bold text-gray-700 hover:text-black ml-[10px]">{'>'}</button>
            </div>
            <div className="flex gap-[7px]">
                <p className="text-[12px] lg:text-[16px] font-normal text-[#6c6f95] pb-[20px]">Seasonal campaigns and trending restaurants!</p>
                <a href="###" className="text-[#4D4DD0] font-bold text-[16px] hidden lg:block">See More {'>'}</a>
            </div>
            <div ref={scrollRef} className=" h-[281px] lg:h-auto flex overflow-x-scroll w-[100%]">
                {
                    data.map((item) => (
                        <CardNoStar key={`disc-${item.id}`} image={item.image} title={item.title} context={item.context}/>
                    ))
                }
            </div>

            <div className="flex items-center justify-center min-w-[390px] min-h-[40px] border rounded-full mt-[12px] mr-[24px] lg:hidden">
                <h1 className="font-bold">See more</h1>
            </div>
            
        </section>

        </div>
    )
}