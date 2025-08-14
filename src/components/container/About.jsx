import { useState } from "react"
import React from "react"

export default function About() {

    const [isOpen, setIsOpen] = useState(false)

    return(
        <div>
            
            {/* About Chope */}
        <section className="p-[20px]">
            <h2 className="font-bold py-[15px] pr-[15px] text-[20px] bg-[#F9F9F9]">About Chope</h2>

            <p className="pb-[10px] text-[#10024a] text-[14px] leading-[20px]">Chope is dining made easy. Our leading dining platform connects diners to restaurants for memorable experiences, more often. 
            <br></br>
            <br></br>
            
            Having seated more than 100 million diners, Chope understands what gets people excited about dining out, and how best to maximise business for over 9,000 restaurant partners. With Chope, diners can discover restaurants, make bookings, save with deals, and order pick-up and delivery on the app. Chope’s demand generating diner platform is seamlessly incorporated with a suite of integrated restaurant solutions that encompass reservation, call, queue, and table management.
            <br></br>
            <br></br>
            Founded in 2011 and currently operating in three countries (Singapore, Thailand, and Indonesia), Chope has grown consistently over the past 14 years. Powering this growth are Chope's close relationships with top restaurant partners, including Commonwealth Concepts, The Lo & Behold Group, Tung Lok Group and Plataran Group. Chope's ecosystem is further enriched by key partnerships with companies such as Alipay, Google, TripAdvisor, Meituan Dianping, Grab, and CapitaLand.</p>



            <p className={isOpen? 'block text-[14px]' :'hidden'}>
            <br></br>DISCOVERY MADE EASY<br></br>
            With over 13,000 restaurants listed on Chope, we'll get you from craving contentment. Our discovery platform gives you a plethora of dining options, where you're bougie or on a budget. Discover new restaurants, familiar favourites, hidden gems, neighbourhood haunts, and more.<br></br><br></br>

            DEALS MADE EASY<br></br>
            Food tastes better with a side of savings! Chope lets you save on what you crave with discounted restaurant deals. The next time you think of dining out, check with Chope to get in on dining vouchers, buy 1 get 1 free deals, off-peak discounts, set menu savings, and the like!<br></br><br></br>

            ORDER & PAY MADE EASY<br></br>
            Some things are worth the wait, but you don’t have to do so standing up or waiting in line. Chope's Order & Pay solution at hawkers, fast food joints, and restaurants takes the chore out of the chow. Easily order food online and pick-up your meals on the Chope app.<br></br><br></br>

            RESERVATIONS MADE EASY<br></br>
            Book a restaurant anytime, anywhere. Choose a restaurant, select a date and time, and you're good to go! View restaurant availability and include special requests too. Not only will you secure restaurant reservations, you'll earn Chope-Dollars after each fulfilled reservation. Grow your Chope-Dollars count and use them to redeem   rewards as part of Chope's loyalty programme.<br></br>
            </p><br></br>
            <button onClick={() => setIsOpen(!isOpen)} className="text-[#286FDC] cursor-pointer">{isOpen ? 'read less' : 'read more'}</button>

        </section>

        </div>
    )
}