import Navbar from "../components/Navbar"
import About from "../components/container/About"
import AdsPic from "../components/container/AdsPic"
import BoxDiscover from "../components/container/BoxDiscover"
import DineSave from "../components/container/DineSave"
import DiscoverRest from "../components/container/DiscoverRest"
import Footer from "../components/container/Footer"
import HotDining from "../components/container/HotDining"
import NewOn from "../components/container/NewOn"
import OurPatners from "../components/container/OurPatners"
import HighlyRec from "../components/container/HighlyRec"
import UserDetailPage from "../components/container/UserDetailPage"


const HomePage = () => {

    return (
        <>
            <Navbar/>
            <BoxDiscover/>
            <DiscoverRest/>
            <HighlyRec/>
            <HotDining/>
            <NewOn/>
            <DineSave/>
            <UserDetailPage/>
            <AdsPic/>
            <OurPatners/>
            <About/>
            <Footer/>
        </>
    )
}

export default HomePage