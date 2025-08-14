import React from "react"
import CardStar from "../card/CardStar"
import { useState,useEffect } from "react"

export default function HighlyRec() {

    
    const [data, setData] = useState([])

    const fetchData = async () => {
        try {
            const res = await axios.get("/data/HighlyData.json")
            console.log(res);
            setData(res.data)
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
      fetchData()
    },[])

    return(
        <div>
            
        {/* Highly Recommended */}
        <section id="recommend-container" className="pl-[24px] lg:pl-[80px] pt-[42px] min-h-[411.391px] lg:min-h-[546.594px] m-[0px] box-content">
            <h1 className="text-[#10024A] font-bold text-[24px] lg:text-[36px] mb-[4px]">Highly Recommended</h1>
            <div className="absolute right-[54px] hidden lg:block">
                <span className="text-[24px]">{'<'}</span> 
                <span className="text-[24px] ml-[10px]">{'>'}</span>
            </div>
            <div className="flex gap-[7px]">
                <p className="text-[12px] lg:text-[16px] font-normal text-[#6c6f95] pb-[20px]">Curated restaurants for you to try!</p>
                <a href="###" className="text-[#4D4DD0] font-bold text-[16px] hidden lg:block">See More {'>'}</a>
            </div>

            <div className=" h-[290px] lg:h-auto bg-white overflow-x-scroll flex w-[100%] mb-[5px]">
                {data.map((data) => (
                    <CardStar key={data.id} image={data.image} title={data.title} context={data.context} review={data.review} star={data.star} rating={data.rating}/>
                   
                ))}

                <div className="item w-[224px] lg:w-[412px] h-[257px] lg:h-[438px] box-content mr-[24px] shrink-0">
                    <img src="https://static.chope.co/uploads/2024/11/s-412x304x80xw_Final-New-Weekend-Brunch-4-1731378949.jpg" alt="" className="min-w-[224px] h-[168px] rounded-sm object-cover lg:w-[412px] lg:h-[304px]"/>
                    <h1 className="w-[224px] lg:w-auto h-auto font-bold pt-[8px] line-clamp-2 lg:line-clamp-none lg:text-[24px]">PA.SO.LA Restaurant (The Ritz-Carlton Jakarta, Pacific Place)</h1>
                    <p className="text-[14px] lg:text-[16px]"><span className="star">⭐⭐⭐⭐⭐</span>4.8 (143 Reviews)</p>
                    <p className="text-[12px] lg:text-[16px] font-normal text-[#6c6f95] mt-[5px]">Buy 2 Get 3: The Mediterranean Brunch</p>
                </div>
                <div className="item w-[224px] lg:w-[412px] h-[257px] lg:h-[438px] box-content mr-[24px] shrink-0">
                    <img src="https://static.chope.co/uploads/2024/05/s-412x304x80xw_1717037587_85277.jpg" alt="" className="min-w-[224px] h-[168px] rounded-sm object-cover lg:w-[412px] lg:h-[304px]"/>
                    <h1 className="w-[224px] lg:w-auto h-auto font-bold pt-[8px] line-clamp-2 lg:line-clamp-none lg:text-[24px]">Arts Café by Raffles Jakarta</h1>
                    <p className="text-[14px] lg:text-[16px]"><span className="star">⭐⭐⭐⭐⭐</span>4.7 (152 Reviews)</p>
                    <p className="text-[12px] lg:text-[16px] font-normal text-[#6c6f95] mt-[5px]">Exclusive offer 30% OFF on Buffet!</p>
                </div>
                <div className="item w-[224px] lg:w-[412px] h-[257px] lg:h-[438px] box-content mr-[24px] shrink-0">
                    <img src="https://static.chope.co/uploads/2024/07/s-412x304x80xw_1721719676_23785.jpg" alt="" className="min-w-[224px] h-[168px] rounded-sm object-cover lg:w-[412px] lg:h-[304px]"/>
                    <h1 className="w-[224px] lg:w-auto h-auto font-bold pt-[8px] line-clamp-2 lg:line-clamp-none lg:text-[24px]">Plan B - Spanish Resto (Permata Senayan)</h1>
                    <p className="text-[14px] lg:text-[16px]"><span className="star">⭐⭐⭐⭐⭐</span>4.8 (146 Reviews)</p>
                    <p className="text-[12px] lg:text-[16px] font-normal text-[#6c6f95] mt-[5px]">An authentic taste of Spain with Tapas and Sangria</p>
                </div>
                <div className="item w-[224px] lg:w-[412px] h-[257px] lg:h-[438px] box-content mr-[24px] shrink-0">
                    <img src="https://static.chope.co/uploads/2022/12/s-412x304x80xw_1671104062_10005.jpg" alt="" className="min-w-[224px] h-[168px] rounded-sm object-cover lg:w-[412px] lg:h-[304px]"/>
                    <h1 className="w-[224px] lg:w-auto h-auto font-bold pt-[8px] line-clamp-2 lg:line-clamp-none lg:text-[24px]">Twelve Chinese Dining</h1>
                    <p className="text-[14px] lg:text-[16px]"><span className="star">⭐⭐⭐⭐⭐</span>4.6 (74 Reviews)</p>
                    <p className="text-[12px] lg:text-[16px] font-normal text-[#6c6f95] mt-[5px]">Indulge in an artful culinary journey</p>
                </div>
                <div className="item w-[224px] lg:w-[412px] h-[257px] lg:h-[438px] box-content mr-[24px] shrink-0">
                    <img src="https://static.chope.co/uploads/2024/06/s-412x304x80xw_1719400136_17857.jpg" alt="" className="min-w-[224px] h-[168px] rounded-sm object-cover lg:w-[412px] lg:h-[304px]"/>
                    <h1 className="w-[224px] lg:w-auto h-auto font-bold pt-[8px] line-clamp-2 lg:line-clamp-none lg:text-[24px]">Sugar & Spice (InterContinental Jakarta Pondok Indah)</h1>
                    <p className="text-[14px] lg:text-[16px]"><span className="star">⭐⭐⭐⭐⭐</span>4.8 (162 Reviews)</p>
                    <p className="text-[12px] lg:text-[16px] font-normal text-[#6c6f95] mt-[5px]">Enjoy a free buffet for every group of 2 diners!</p>
                </div>
                <div className="item w-[224px] lg:w-[412px] h-[257px] lg:h-[438px] box-content mr-[24px] shrink-0">
                    <img src="https://static.chope.co/uploads/2023/06/s-412x304x80xw_1685958506_43355.jpg" alt="" className="min-w-[224px] h-[168px] rounded-sm object-cover lg:w-[412px] lg:h-[304px]"/>
                    <h1 className="w-[224px] lg:w-auto h-auto font-bold pt-[8px] line-clamp-2 lg:line-clamp-none lg:text-[24px]">Sailendra (JW Marriott Hotel Jakarta)</h1>
                    <p className="text-[14px] lg:text-[16px]"><span className="star">⭐⭐⭐⭐⭐</span>4.5 (453 Reviews)</p>
                    <p className="text-[12px] lg:text-[16px] font-normal text-[#6c6f95] mt-[5px]">Enjoy Buy 1 Dine 2 Lunch/Dinner Buffet</p>
                </div>


                


            </div>

            <div className="flex items-center justify-center min-w-[390px] min-h-[40px] border rounded-full mt-[12px] lg:hidden">
                <h1 className="font-bold">See more</h1>
            </div>
            
        </section>

        </div>
    )
}