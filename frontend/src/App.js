import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate ,useLocation} from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Services from "./components/sections/Services";
import Experience from "./components/sections/Experience";
import Resume from "./components/sections/Resume";
import Post from "./components/sections/Post"; 
import Contact from "./components/sections/Contact";
import Certifications from "./components/sections/Certifications";
import Footer from "./components/layout/Footer";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Browser ki memory ko disable karne ke liye use kiya
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    // Turant top par home per fetch ho refresh ke time
    window.scrollTo(0, 0);

    // Ek chota sa backup delay taaki browser jump na kare
    const timer = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 10);

    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <div className="bg-white min-h-screen">
        <Navbar />
        <ScrollToTop />

        <div className="lg:ml-[296px] w-full lg:w-[calc(100%-296px)] overflow-x-hidden min-h-screen">          
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/services" element={<Services />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/post" element={<Post />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/contact" element={<Contact />} />
             <Route path="/achievements" element={<Certifications />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>

          <Footer />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;