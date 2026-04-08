
// // src/App.jsx
// import { BrowserRouter, Routes, Route } from 'react-router-dom';

// // Layout components — using YOUR exact file names
// import Navbar from './components//Navbar';          // ← Navabar.jsx
// import Footer from './components/layout/Footer';

// // Landing page sections — using YOUR exact file names
// import Hero from './components/sections/Hero';
// import About from './components/sections/About';
// import Services from './components/sections/Services';
// import Industries from './components/sections/Industries';
// import WhyChooseUs from './components/sections/WhyChooseUs';
// import Testimonials from './components/sections/Testmonials';   // ← Testmonials.jsx
// import CTASection from './components/sections/CTASection';      // ← CTASectin.jsx ← this was the problem

// // Dedicated page
// import AboutUs from './pages/AboutUs';

// function App() {
//   return (
//     <BrowserRouter>
//       <div className="min-h-screen bg-gray-950 text-white flex flex-col">
//         {/* Navbar */}
//         <Navbar />

//         {/* Main content */}
//         <main className="flex-grow">
//           <Routes>
//             {/* Home / Landing Page */}
//             <Route
//               path="/"
//               element={
//                 <>
//                   <Hero />
//                   <About />
//                   <Services />
//                   <Industries />
//                   <WhyChooseUs />
//                   <Testimonials />
//                   <CTASection />
//                 </>
//               }
//             />

//             {/* About Us page */}
//             <Route path="/about-us" element={<AboutUs />} />
//           </Routes>
//         </main>

//         {/* Footer */}
//         <Footer />
//       </div>
//     </BrowserRouter>
//   );
// }

// export default App;
// src/App.jsx
// import { BrowserRouter, Routes, Route } from 'react-router-dom';

// // Layout - using your exact file names
// import Navbar from './components/Navbar';
// import Footer from './components/layout/Footer';

// // Landing page sections - exact names from your folder
// import Hero from './components/sections/Hero';
// import About from './components/sections/About';
// import Services from './components/sections/ServicesSection';
// import Industries from './components/sections/Industries';
// import WhyChooseUs from './components/sections/WhyChooseUs';
// import Testimonials from './components/sections/Testmonials';
// import CTASection from './components/sections/CTASection';

// // Dedicated page
// import AboutUs from './pages/AboutUs';
// import ServicesPage from './pages/ServicesPage'; // ← this was missing!

// function App() {
//   return (
//     <BrowserRouter>
//       <div className="min-h-screen bg-gray-950 text-white flex flex-col">
//         {/* Navbar - always visible */}
//         <Navbar />

//         {/* Main content - grows to fill space */}
//         <main className="flex-grow">
//           <Routes>
//             {/* Home / Landing Page - all sections */}
//             <Route
//               path="/"
//               element={
//                 <>
//                   <Hero />
//                   <About />
//                   <Services />
//                   <Industries />
//                   <WhyChooseUs />
//                   <Testimonials />
//                   <CTASection />
//                 </>
//               }
//             />

//             {/* About Us page - this was missing! */}
//             <Route path="/about" element={<AboutUs />} />
//             <Route path="/services" element={<ServicesPage />} />
            
//           </Routes>
//         </main>

//         {/* Footer - always at bottom */}
//         <Footer />
//       </div>
//     </BrowserRouter>
//   );
// }

// export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from './components/ScrollToTop';

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

// Landing page sections
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import ServicesSection from "./components/sections/ServicesSection";
import Industries from "./components/sections/Industries";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import Testimonials from "./components/sections/Testmonials";
import CTASection from "./components/sections/CTASection";

// Pages
import AboutUs from "./pages/AboutUs";
import ServicesPage from "./pages/ServicesPage";
import CareerPage from "./pages/CareerPage";
import TechnologyConsulting from "./pages/services/TechnologyConsulting";
import ServiceDetail from "./pages/ServiceDetail";
import ContactPage from "./pages/ContactPage";
import Privacy from "./pages/Privacy";
import TermsConditions from "./pages/TermsConditions";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-gray-950 text-white flex flex-col">
        {/* Navbar - always visible */}
        <Navbar />

        {/* Main content */}
        <main className="flex-grow">
          <Routes>
            {/* Home / Landing Page */}
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <About />
                  <ServicesSection />
                  <Industries />
                  <WhyChooseUs />
                  <Testimonials />
                  <CTASection />
                </>
              }
            />

            {/* About Us */}
            <Route path="/about" element={<AboutUs />} />

            {/* Services main page */}
            <Route path="/services" element={<ServicesPage />} />

            {/* Career page */}
            <Route path="/career" element={<CareerPage />} />

            {/* Dedicated service page for Technology Consulting */}
            <Route path="/services/technology-consulting" element={<TechnologyConsulting />} />

            {/* Dynamic service detail pages from backend */}
            <Route path="/services/:slug" element={<ServiceDetail />} />

            {/* Contact page */}
            <Route path="/contact" element={<ContactPage />} />
            {/* Privacy Policy */}
            <Route path="/privacy-policy" element={<Privacy />} />
            <Route path="/terms-conditions" element={<TermsConditions />} />
            
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;


