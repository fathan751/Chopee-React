export default function PopularGuide() {

    return(
        <div>
            
        {/* Popular Guides */}
        <section id="discover-container" className="pl-[24px] lg:pl-[80px] pt-[42px] min-h-[411.391px lg:min-h-[527.594px] m-[0px] box-content">
            <h1 className="text-[#10024A] font-bold text-[24px] lg:text-[36px] mb-[4px]">Popular Guides</h1>
            <div className="absolute right-[54px] hidden lg:block">
                <span className="text-[24px]">{'<'}</span> 
                <span className="text-[24px] ml-[10px]">{'>'}</span>
            </div>
            <div className="flex gap-[7px]">
                <p className="text-[12px] lg:text-[16px] font-normal text-[#6c6f95] pb-[20px]">Eat your way around the city, wherever you are</p>
                <a href="###" className="text-[#4D4DD0] font-bold text-[16px] hidden lg:block">See More {'>'}</a>
            </div>
            {/* item */}
            <div className=" h-[281px] lg:h-auto flex overflow-x-scroll w-[100%]">
                <div className="item w-[224px] min-h-[257px] lg:w-[412px] lg:h-[419px] mr-[24px] ">
                    <img src="https://static.chope.co/uploads/2023/08/s-412x308x80xw_1690855309_46277.png" alt="" className="min-w-[224px] lg:min-w-[412px] h-[168px] lg:h-[308px] rounded-md object-cover cursor-pointer"/>
                    <h1 className="w-auto h-auto font-bold pt-[8px] lg:text-[24px]">Around Indonesia Guide</h1>
                    <p className="text-[12px] font-normal text-[#6c6f95] mt-[5px] lg:text-[16px]">Your ultimate dining guide across Indonesia</p>
                </div>
                <div className="item w-[224px] h-[257px] lg:w-[412px] lg:h-[419px] mr-[24px] ">
                    <img src="https://static.chope.co/uploads/2022/06/s-412x308x80xw_1654659933_48357.png" alt="" className="min-w-[224px] lg:min-w-[412px] h-[168px] lg:h-[308px] rounded-md object-cover cursor-pointer"/>
                    <h1 className="w-auto h-auto font-bold pt-[8px] lg:text-[24px]">Steak Guide</h1>
                    <p className="text-[12px] font-normal text-[#6c6f95] mt-[5px] lg:text-[16px]">The next time you’re craving some juicy, tender beef, head down to one of these restaurants to curb them</p>
                </div>
                <div className="item w-[224px] h-[257px] lg:w-[412px] lg:h-[419px] mr-[24px] ">
                    <img src="https://static.chope.co/uploads/2018/08/s-412x308x80xw_IMG_20180727_120408_jpg_1533826292.jpg" alt="" className="min-w-[224px] lg:min-w-[412px] h-[168px] lg:h-[308px] rounded-md object-cover cursor-pointer"/>
                    <h1 className="w-auto h-auto font-bold pt-[8px] lg:text-[24px]">Japanese Guide</h1>
                    <p className="text-[12px] font-normal text-[#6c6f95] mt-[5px] lg:text-[16px]">Your fix for sushi, sashimi, ramen, yakitori and more</p>
                </div>
                <div className="item w-[224px] h-[257px] lg:w-[412px] lg:h-[419px] mr-[24px] ">
                    <img src="https://static.chope.co/uploads/2021/02/s-412x308x80xw_1614400977_87993.jpg" alt="" className="min-w-[224px] lg:min-w-[412px] h-[168px] lg:h-[308px] rounded-md object-cover cursor-pointer"/>
                    <h1 className="w-auto h-auto font-bold pt-[8px] lg:text-[24px]">Buffet Guide</h1>
                    <p className="text-[12px] font-normal text-[#6c6f95] mt-[5px] lg:text-[16px] line-clamp-2">Whether you're a born-and-bred, or an adopted member of the Indonesia family, buffets are a rite of passage in our foodie city!</p>
                </div>
                <div className="item w-[224px] h-[257px] lg:w-[412px] lg:h-[419px] mr-[24px] ">
                    <img src="https://static.chope.co/uploads/2020/06/s-412x308x80xw_1592813138_13355.jpg" alt="" className="min-w-[224px] lg:min-w-[412px] h-[168px] lg:h-[308px] rounded-md object-cover cursor-pointer"/>
                    <h1 className="w-auto h-auto font-bold pt-[8px] lg:text-[24px]">Al-fresco Dining Guide</h1>
                    <p className="text-[12px] font-normal text-[#6c6f95] mt-[5px] lg:text-[16px]">Try something different and dine in the fresh air today</p>
                </div>
                <div className="item w-[224px] h-[257px] lg:w-[412px] lg:h-[419px] mr-[24px] ">
                    <img src="https://static.chope.co/uploads/2021/02/s-412x308x80xw_1614400842_51201.jpg" alt="" className="min-w-[224px] lg:min-w-[412px] h-[168px] lg:h-[308px] rounded-md object-cover cursor-pointer"/>
                    <h1 className="w-auto h-auto font-bold pt-[8px] lg:text-[24px]">Brunch Guide</h1>
                    <p className="text-[12px] font-normal text-[#6c6f95] mt-[5px] lg:text-[16px]">Begin your weekend with a hearty brunch!</p>
                </div>
                <div className="item w-[224px] h-[257px] lg:w-[412px] lg:h-[419px] mr-[24px] ">
                    <img src="https://static.chope.co/uploads/2020/08/s-412x308x80xw_1596514063_62855.jpg" alt="" className="min-w-[224px] lg:min-w-[412px] h-[168px] lg:h-[308px] rounded-md object-cover cursor-pointer"/>
                    <h1 className="w-auto h-auto font-bold pt-[8px] lg:text-[24px]">Instagramable Restaurants</h1>
                    <p className="text-[12px] font-normal text-[#6c6f95] mt-[5px] lg:text-[16px]">Restaurants with great food and interiors, perfect for the 'Gram!</p>
                </div>
                <div className="item w-[224px] h-[257px] lg:w-[412px] lg:h-[419px] mr-[24px] ">
                    <img src="https://static.chope.co/uploads/2021/08/s-412x308x80xw_1630045433_11125.jpg" alt="" className="min-w-[224px] lg:min-w-[412px] h-[168px] lg:h-[308px] rounded-md object-cover cursor-pointer"/>
                    <h1 className="w-auto h-auto font-bold pt-[8px] lg:text-[24px]">New on Chope</h1>
                    <p className="text-[12px] font-normal text-[#6c6f95] mt-[5px] lg:text-[16px]">Newly-listed restaurants you don't want to miss</p>
                </div>
                <div className="item w-[224px] h-[257px] lg:w-[412px] lg:h-[419px] mr-[24px] ">
                    <img src="https://static.chope.co/uploads/2021/02/s-412x308x80xw_1614401231_25337.jpg" alt="" className="min-w-[224px] lg:min-w-[412px] h-[168px] lg:h-[308px] rounded-md object-cover cursor-pointer"/>
                    <h1 className="w-auto h-auto font-bold pt-[8px] lg:text-[24px]">Hot Pot Guide</h1>
                    <p className="text-[12px] font-normal text-[#6c6f95] mt-[5px] lg:text-[16px]">Indulge in hot bubbling pots of goodness!</p>
                </div>
                

            </div>

            <div className="flex items-center justify-center min-w-[390px] min-h-[40px] border rounded-full mt-[12px] mr-[24px] lg:hidden">
                <h1 className="font-bold">See more</h1>
            </div>
            
        </section>

        </div>
    )
}