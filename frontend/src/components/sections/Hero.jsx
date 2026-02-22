import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom"; 
import profileImg from "../../assets/profile.jpg";

const Hero = () => {
  const navigate = useNavigate(); 

  return (
    <section
  id="home"
  className="min-h-screen w-full flex flex-col justify-start items-start px-6 md:px-20 bg-white pt-24 md:pt-32 overflow-x-hidden scroll-mt-20">
  
  <motion.div
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.8 }}
  className="mb-8 relative"
  >

  <div className="w-40 h-40 md:w-64 md:h-64 rounded-full overflow-hidden shadow-2xl border-4 border-black bg-gray-100">
   <img
    src={profileImg}
    alt="Samir Khan"
    className="w-full h-full object-cover object-top transform scale-100"
    style={{ imageRendering: "auto" }} 
    />
  </div>
  </motion.div>


    <div className="max-w-3xl">
        <h1 className="text-3xl md:text-6xl font-bold text-gray-900 leading-tight">
          Samir Khan
        </h1>

        <h2 className="mt-4 text-2xl text-gray-900 font-medium leading-snug">
          Software Engineer | Django | REST APIs | React.js
        </h2>

        <p className="mt-6 text-lg text-gray-900 leading-relaxed">
          I am a backend-focused developer building secure, scalable, and high-performance web applications using Django, Django REST Framework, and React.js.
          Currently working as a Django Developer, I develop efficient REST APIs, optimize database performance, and contribute to responsive frontend experiences.
          <br/>With a foundational understanding of data engineering and cloud concepts, I focus on delivering clean and reliable solutions.
          I continuously focus on writing maintainable code, improving system performance, and following best development practices to ensure long-term scalability and stability.
        </p>

        <div className="mt-8 flex flex-wrap gap-6">
          <button 
            onClick={() => navigate("/resume")} 
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:translate-y-1 transition-transform"
          >
            Download Resume
          </button>

          <button 
            onClick={() => navigate("/contact")} 
            className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
          >
            Contact Me
          </button>
        </div>
    </div>
    </section>
  );
};

export default Hero;