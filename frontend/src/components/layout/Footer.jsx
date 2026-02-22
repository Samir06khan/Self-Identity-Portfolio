import { motion } from "framer-motion";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-white border-t border-gray-100 py-12 px-6 md:px-20 overflow-x-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="flex flex-col items-center md:items-start"
        >
          <h2 className="text-xl font-black text-gray-900 tracking-tighter uppercase">
            Samir Khan
            <span className="text-red-600 ml-1">_</span>
          </h2>
          <p className="text-gray-400 text-xs font-bold tracking-widest uppercase mt-1">
            Backend Developer 
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-6 md:gap-10">
          {["Skills", "Experience", "Projects", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-gray-500 hover:text-red-600 font-bold uppercase text-xs tracking-widest transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="flex gap-5"
        >
        </motion.div>
      </div>

      <div className="mt-12 pt-8 border-t border-gray-50 text-center">
        <p className="text-gray-800 text-[10px] font-black uppercase tracking-[0.3em]">
          &copy; {currentYear} | Designed & Built by Samir
        </p>
      </div>
    </footer>
  );
};

export default Footer;