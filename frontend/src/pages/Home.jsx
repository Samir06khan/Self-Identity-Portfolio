import Hero from "../components/sections/Hero";
import Skills from "../components/sections/Skills";
import Projects from "../components/sections/Projects";
import Services from "../components/sections/Services";
import Experience from  "../components/sections/Experience";
import Certifications from "../components/sections/Certifications";
import Resume from "../components/sections/Resume";
import Post from "../components/sections/Post";
import Contact from "../components/sections/Contact";
import Footer from "../components/layout/Footer";

const Home = () => {
  return (
    <>
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <Services />
      <Certifications />
      <Resume />
       <Post/>  
       <Contact />  

    </>
  );
};

export default Home;
