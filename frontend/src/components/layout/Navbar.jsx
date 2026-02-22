import { useState, useEffect, useMemo } from "react";
import { Link, useLocation } from "react-router-dom"; 
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const location = useLocation();

  const navItems = useMemo(() => 
    ["Home", "Skills", "Experience", "Projects", "Services", "Achievements", "Resume", "Post", "Contact"], 
  []);

  useEffect(() => {
    const currentPath = location.pathname === "/" ? "home" : location.pathname.substring(1);
    setActiveSection(currentPath);

    const element = document.getElementById(currentPath);
    if (element) {
      const timer = setTimeout(() => {
        element.scrollIntoView({ behavior: "smooth" });
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [location.pathname]); 

  useEffect(() => {
    let isReady = false;
    const timeout = setTimeout(() => { isReady = true; }, 100);

    const handleScrollSync = () => {
      if (!isReady) return; 
      const scrollPosition = window.scrollY + (window.innerHeight / 3);
      navItems.forEach((item) => {
        const itemId = item.toLowerCase();
        const el = document.getElementById(itemId);
        if (el) {
          const sectionTop = el.offsetTop;
          const sectionHeight = el.offsetHeight;
          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            setActiveSection(itemId);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScrollSync);
    return () => {
      window.removeEventListener("scroll", handleScrollSync);
      clearTimeout(timeout);
    };
  }, [navItems]);

  const handleNavClick = (itemId) => {
    setActiveSection(itemId);
    setIsOpen(false); // for use close mobile menu
    const element = document.getElementById(itemId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* MOBILE */}
      <div className="md:hidden fixed top-0 left-0 w-full bg-white z-[110] border-b border-gray-100 px-6 py-4 flex justify-between items-center">
        <button onClick={() => setIsOpen(!isOpen)} className="relative w-8 h-8 flex flex-col justify-center items-center">
          <div className={`w-6 h-1 bg-black transition-all ${isOpen ? "rotate-45 translate-y-1" : "-translate-y-2"}`}></div>
          <div className={`w-6 h-1 bg-black transition-all ${isOpen ? "opacity-0" : "opacity-100"}`}></div>
          <div className={`w-6 h-1 bg-black transition-all ${isOpen ? "-rotate-45 -translate-y-1" : "translate-y-2"}`}></div>
        </button>
      </div>

      {/* MOBILE REVEAL PANEL */}
      <div className={`md:hidden fixed inset-0 z-[100] bg-white transition-all duration-500 ${isOpen ? "translate-y-0" : "-translate-y-full"}`}>
        <div className="flex flex-col h-full p-10 pt-24">
          <div className="flex flex-col gap-6">
            {navItems.map((item, index) => {
              const itemId = item.toLowerCase();
              return (
                <Link
                  key={index}
                  to={item === "Home" ? "/" : `/${itemId}`}
                  onClick={() => handleNavClick(itemId)}
                  className={`flex items-center text-2xl font-black uppercase tracking-tighter transition-all ${
                    activeSection === itemId ? "text-orange-600 translate-x-2" : "text-gray-800"
                  }`}
                >
                  {activeSection === itemId && <span className="mr-2">→</span>}
                  {item}
                </Link>
              );
            })}
          </div>
          
          <div className="mt-auto pb-10 flex gap-8 text-3xl">
            <a href="https://github.com/Samir06khan" target="_blank" rel="noreferrer" className="text-gray-800"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/samir-khan3" target="_blank" rel="noreferrer" className="text-blue-600"><FaLinkedin /></a>
          </div>
        </div>
      </div>



      {/* DESKTOP SIDEBAR */}
      <nav className="hidden md:flex fixed top-0 left-0 h-full bg-white z-[90] flex-col p-12 w-64 border-r border-gray-50">
        <div className="mb-12">
          <h1 className="text-3xl font-black uppercase tracking-tighter leading-none">
            <span className="text-orange-600">Navigation</span>
          </h1>
        </div>
        
        <ul className="flex flex-col gap-5">
          {navItems.map((item) => {
            const itemId = item.toLowerCase();
            return (
              <li key={item}>
                <Link
                  to={item === "Home" ? "/" : `/${itemId}`}
                  onClick={() => handleNavClick(itemId)}
                  className={`group flex items-center text-lg font-black tracking-widest transition-all duration-300 ${
                    activeSection === itemId ? "text-orange-600 translate-x-3" : "text-gray-700 hover:text-black hover:translate-x-1"
                  }`}
                >
                  <span className={`mr-2 transition-opacity duration-300 ${activeSection === itemId ? "opacity-100" : "opacity-0 group-hover:opacity-50"}`}>
                    →
                  </span>
                  {item}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-auto flex gap-5 text-2xl">
           <a href="https://github.com/Samir06khan" target="_blank" rel="noreferrer" className="hover:text-gray-700 transition-colors"><FaGithub /></a>
           <a href="https://www.linkedin.com/in/samir-khan3" target="_blank" rel="noreferrer" className="hover:text-blue-600 transition-colors"><FaLinkedin /></a>
        </div>
      </nav>
    </>
  );
};

export default Navbar;