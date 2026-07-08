
import Navbar from "../components/Navbar";
import Hero from "../components/hero";
import About from "../components/About";
import Services from "../components/Services";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import WhyChooseUs from "../components/WhyChooseUs";
function Home() {

    return (

        <>

            <Navbar />

            <Hero />

            <About />

            <Services />
                <Projects />
                <Contact/>
                 <WhyChooseUs />
                <Footer/>

        </>

    );

}


    

export default Home;