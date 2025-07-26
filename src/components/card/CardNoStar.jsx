

const CardNoStar = ({image,title,context}) => {


    return(
    
            <div className="item w-[224px] min-h-[257px] lg:w-[412px] lg:h-[419px] mr-[24px] ">
                    <img src={image} alt="" className="min-w-[224px] lg:min-w-[412px] h-[168px] lg:h-[308px] rounded-md object-cover cursor-pointer"/>
                    <h1 className="w-auto h-auto font-bold pt-[8px] lg:text-[24px]">{title}</h1>
                    <p className="text-[12px] font-normal text-[#6c6f95] mt-[5px] lg:text-[16px]">{context}</p>
            </div>
    )
}

export default CardNoStar