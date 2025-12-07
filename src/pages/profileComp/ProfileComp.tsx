import Footer from "../../Component/profilecomp/footer/Footer";
import Header from "../../Component/profilecomp/headNav/Header";
import Benefit from "../../Component/profilecomp/section/Benefit";
import Carousel from "../../Component/profilecomp/section/Carousel";
import Chatbot from "../../Component/profilecomp/section/Chatbot";
import Hero from "../../Component/profilecomp/section/Hero";
import OurTeam from "../../Component/profilecomp/section/OurTeam";

export default function ProfileComp(){
    return (
        <div className="w-full overflow-x-hidden">
            <Header/>
            <main className="w-full">
                {/* Hero */}
                <Hero/>
                {/* Carousel */}
                <Carousel/>
                {/* Benefits */}
                <Benefit/>
                {/* Team */}
                <OurTeam/>
            </main>
            <Footer/>
            <Chatbot/>
        </div>
    )
}