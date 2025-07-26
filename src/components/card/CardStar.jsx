

const CardStar = ({image,title,context,star,rating,review}) => {


    return(
        <div className="item w-[224px] lg:w-[412px] h-[257px] lg:h-[438px] box-content mr-[24px] shrink-0">
                    <img src={image} alt="" className="min-w-[224px] h-[168px] rounded-sm object-cover lg:w-[412px] lg:h-[304px]"/>
                    <h1 className="w-[224px] lg:w-auto h-auto font-bold pt-[8px] line-clamp-2 lg:line-clamp-none lg:text-[24px]">{title}</h1>
                    {rating && (
                        <p className="text-[14px] lg:text-[16px]"><span className="star">{star}</span>{rating} ({review})</p>
                    )}
                    <p className="text-[12px] lg:text-[16px] font-normal text-[#6c6f95] mt-[5px]">{context}</p>
                    
                    
        </div>
    )
}

export default CardStar