import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Features from '../components/Features'
import Stats from '../components/Stats'
import Pricing from '../components/Pricing'
import HowItWorks from '../components/HowItWorks'
import Platform from '../components/Platform'
import WhyChooseUs from '../components/WhyChooseUs'
import MarketAnalysis from '../components/MarketAnalysis'
import Footer from '../components/Footer'

const Home = () => {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <Features />
                <Stats />
                <Pricing />
                <HowItWorks />
                <Platform />
                <WhyChooseUs />
                <MarketAnalysis />
            </main>
            <Footer />
        </>
    )
}

export default Home
