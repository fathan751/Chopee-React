export default function AdsPic() {

    return(
        <div>
            
            {/* Dining made easy */}
        <section className="ads-container w-[100%] h-[272px] mt-[62px] bg-[url(https://static.chope.co/static/mainwebsite5.0/images/desktop_app_pattern.png?date=20250611)] bg-cover ">
            <div className="mx-auto my-[0px] w-[288px] lg:w-[1000px] xl:w-[1280px] h-[316px] lg:h-[200px] lg:pl-[218px]">
                <h1 className="pt-[28px] lg:pt-[44px] text-left w-fit font-bold text-[24px] lg:text-[36px]">DINING MADE EASY</h1>
                <p className="mt-[9px] lg:mt-[28px] text-left w-fit text-[12px] lg:text-[16px] leading-[20px] text-[#6c6f95]">Download teh app for a better experience</p>
                <div className="relative flex gap-[20px]">
                    <div className="lg:flex mt-[28px]">
                        <img src="https://static.chope.co/static/mainwebsite5.0/img/Desktop_AppStore.png?date=20250611" alt="" className="w-[96px] lg:w-[132px] lg:h-[40px] h-[28px] mr-[16px] "/>
                        <img src="https://static.chope.co/static/mainwebsite5.0/img/Desktop_PlayStore.png?date=20250611" alt="" className="w-[96px] lg:w-[132px]        lg:h-[40px] h-[28px] mt-[16px] lg:mt-[0px] mr-[16px] "/>
                    </div>
                
                    <img src="https://static.chope.co/static/mainwebsite5.0/images/desktop_iphone.png?date=20250611" alt="" className="w-[104px] lg:w-[216px] lg:h-[351.688px] h-[160px] object-contain absolute right-[0px] lg:right-[256px] top-[20px] lg:top-[-162px] "/>
                </div>
            </div>        
        </section>

        {/* take your restaurant to the next level */}
        <section className="mt-[45px] w-[100%] h-[375px] bg-cover bg-[url(https://static.chope.co/static/mainwebsite5.0/img/Mobile_ChopeCloud_Banner.jpg)] bg-no-repeat lg:hidden"></section>
        <section className="mt-[60px] w-[100%] h-[384px] bg-cover bg-[url(https://static.chope.co/static/mainwebsite5.0/img/Desktop_ChopeCloud_Banner.png)] bg-no-repeat hidden lg:block"></section>

        </div>
    )
}