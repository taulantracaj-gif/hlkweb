import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import AboutUs from "./components/AboutUs";
import InsuranceSection from "./components/InsuranceSection";
import NewsSlider from "./components/NewsSlider";
import Footer from "./components/Footer";
import SinglePage from "./pages/SinglePage";
import AboutUsPage from "./pages/aboutus/AboutUsPage";
import Career from "./pages/aboutus/Career";
import ProductPage from "./pages/product/ProductPage";

// ✅ Added import for sidebar
import InfoSidebar from "./components/InfoSidebar";

function App() {
    return (
        <Router>
            <Header />
            <Routes>
                <Route
                    path="/"
                    element={
                        <>
                            <Hero />
                            <Services />
                            <AboutUs />
                            <InsuranceSection />
                            <NewsSlider />
                        </>
                    }
                />

                {/* Single Page */}
                <Route path="/singlepage" element={<SinglePage />} />
                <Route path="/aboutus" element={<AboutUsPage />} />
                <Route path="/aboutus/:id" element={<AboutUsPage />} />
                <Route path="/career" element={<Career />} />
                <Route path="/product/:id" element={<ProductPage />} />
            </Routes>
            <Footer />

            {/* ✅ Added floating sidebar (always visible on all pages) */}
            <InfoSidebar />
        </Router>
    );
}

export default App;
