export default function HotDining() {

    return(
        <div>
            
            {/* Hot Dining Spots */}
        <section id="recommend-container" className="pl-[24px] lg:pl-[80px] pt-[42px] min-h-[411.391px] lg:min-h-[546.594px] m-[0px] box-content">
            <h1 className="text-[#10024A] font-bold text-[24px] lg:text-[36px] mb-[4px]">Hot Dining Spots</h1>
            <div className="absolute right-[54px] hidden lg:block">
                <span className="text-[24px]">{'<'}</span> 
                <span className="text-[24px] ml-[10px]">{'>'}</span>
            </div>
            <div className="flex gap-[7px]">
                <p className="text-[12px] lg:text-[16px] font-normal text-[#6c6f95] pb-[20px]">Restaurants people are talking about</p>
                <a href="###" className="text-[#4D4DD0] font-bold text-[16px] hidden lg:block">See More {'>'}</a>
            </div>

            <div className=" h-[290px] lg:h-auto bg-white overflow-x-scroll flex w-[100%] mb-[5px]">
                <div className="item w-[224px] lg:w-[412px] h-[257px] lg:h-[438px] box-content mr-[24px] shrink-0">
                    <img src="https://static.chope.co/uploads/2023/08/s-412x304x80xw_1693283369_18920.jpg" alt="" className="min-w-[224px] h-[168px] rounded-sm object-cover lg:w-[412px] lg:h-[304px]"/>
                    <h1 className="w-[224px] lg:w-auto h-auto font-bold pt-[8px] line-clamp-2 lg:line-clamp-none lg:text-[24px]">Okuzono Japanese Dining</h1>
                    <p className="text-[14px] lg:text-[16px]"><span className="star">⭐⭐⭐⭐⭐</span> 4.9 (127 Reviews)</p>
                    <p className="text-[14px] lg:text-[16px] text-[#6c6f95]">An authentic izakaya concept at Senopati</p>
                </div>
                <div className="item w-[224px] lg:w-[412px] h-[257px] lg:h-[438px] box-content mr-[24px] shrink-0">
                    <img src="https://static.chope.co/uploads/2025/04/s-412x304x80xw_Untitled-design-19-1744275617.png" alt="" className="min-w-[224px] h-[168px] rounded-sm object-cover lg:w-[412px] lg:h-[304px]"/>
                    <h1 className="w-[224px] lg:w-auto h-auto font-bold pt-[8px] line-clamp-2 lg:line-clamp-none lg:text-[24px]">Asia Restaurant (The Ritz-Carlton Jakarta, Mega Kuningan)</h1>
                    <p className="text-[14px] lg:text-[16px]"><span className="star">⭐⭐⭐⭐⭐</span>4.47 (495 Reviews)</p>
                    <p className="text-[12px] lg:text-[16px] font-normal text-[#6c6f95] mt-[5px]">All-you-can-eat buffet with an open kitchen</p>
                </div>
                <div className="item w-[224px] lg:w-[412px] h-[257px] lg:h-[438px] box-content mr-[24px] shrink-0">
                    <img src="https://static.chope.co/uploads/2023/11/s-412x304x80xw_1698889295_40383.jpg" alt="" className="min-w-[224px] h-[168px] rounded-sm object-cover lg:w-[412px] lg:h-[304px]"/>
                    <h1 className="w-[224px] lg:w-auto h-auto font-bold pt-[8px] line-clamp-2 lg:line-clamp-none lg:text-[24px]">PA.SO.LA Restaurant (The Ritz-Carlton Jakarta, Pacific Place)</h1>
                    <p className="text-[14px] lg:text-[16px]"><span className="star">⭐⭐⭐⭐⭐</span>4.8 (143 Reviews)</p>
                    <p className="text-[12px] lg:text-[16px] font-normal text-[#6c6f95] mt-[5px]">Buy 2 Get 3: The Mediterranean Brunch</p>
                </div>
                <div className="item w-[224px] lg:w-[412px] h-[257px] lg:h-[438px] box-content mr-[24px] shrink-0">
                    <img src="https://static.chope.co/uploads/2023/05/s-412x304x80xw_1684991569_45208.jpg" alt="" className="min-w-[224px] h-[168px] rounded-sm object-cover lg:w-[412px] lg:h-[304px]"/>
                    <h1 className="w-[224px] lg:w-auto h-auto font-bold pt-[8px] line-clamp-2 lg:line-clamp-none lg:text-[24px]">Soichiro Irori Style Japanese Steakhouse</h1>
                    <p className="text-[14px] lg:text-[16px]"><span className="star">⭐⭐⭐⭐⭐</span>4.8 (38 Reviews)</p>
                    <p className="text-[12px] lg:text-[16px] font-normal text-[#6c6f95] mt-[5px]">Savor the richness if perfection</p>
                </div>
                <div className="item w-[224px] lg:w-[412px] h-[257px] lg:h-[438px] box-content mr-[24px] shrink-0">
                    <img src="https://static.chope.co/uploads/2024/12/s-412x304x80xw_Final-Ambience-6-1734661422.jpg" alt="" className="min-w-[224px] h-[168px] rounded-sm object-cover lg:w-[412px] lg:h-[304px]"/>
                    <h1 className="w-[224px] lg:w-auto h-auto font-bold pt-[8px] line-clamp-2 lg:line-clamp-none lg:text-[24px]">Chanba Private Room Grill (Puri)</h1>
                    <p className="text-[14px] lg:text-[16px]"><span className="star">⭐⭐⭐⭐⭐</span>4.7 (7 Reviews)</p>
                    <p className="text-[12px] lg:text-[16px] font-normal text-[#6c6f95] mt-[5px]">All-in-one private grill</p>
                </div>


            </div>

            <div className="flex items-center justify-center min-w-[390px] min-h-[40px] border rounded-full mt-[12px] lg:hidden">
                <h1 className="font-bold">See more</h1>
            </div>
            
        </section>

        </div>
    )
}