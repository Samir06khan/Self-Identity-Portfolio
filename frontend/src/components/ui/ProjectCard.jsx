import React from "react";
import { motion } from "framer-motion";

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
  
      className="group relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6 p-5 md:p-8 border-b border-gray-100 hover:bg-gray-50/50 transition-all rounded-3xl w-full overflow-hidden"
    >
      <div className="flex items-start md:items-center gap-6 flex-grow">
      
        {/* Index Number */}
        <div className="flex-shrink-0">
          <span className="text-4xl md:text-5xl font-black text-gray-100 group-hover:text-red-100 transition-colors duration-300">
            0{index + 1}
          </span>
        </div>

        {/* Content - Iski width ko limit kiya taaki arrow pass aaye */}
        <div className="space-y-3 max-w-2xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 bg-red-50 text-red-600 text-[10px] font-black uppercase tracking-widest rounded-full">
              {project.type || "N/A"}
            </span>
            <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">
              {project.duration}
            </span>
          </div>
          
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 group-hover:text-red-600 transition-colors duration-300">
            {project.title}
          </h3>
          
          <p className="text-gray-500 text-sm md:text-base leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1">
            {project.tech.map((t, i) => (
              <span key={i} className="text-[12px] md:text-[14px] font-bold text-gray-400 uppercase tracking-tighter">
                #{t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-shrink-0 self-end md:self-center">
        <motion.a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-gray-900 group-hover:text-white group-hover:border-gray-900 transition-all duration-300 shadow-sm"
        >
          <span className="text-xl md:text-2xl font-light">→</span>
        </motion.a>
      </div>
    </motion.div>
  );
};

export default ProjectCard;