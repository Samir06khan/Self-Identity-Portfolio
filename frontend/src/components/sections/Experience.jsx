import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from "framer-motion";

const Experience = () => {
  const [experience, setExperience] = useState([]);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/experience/')
      .then(res => {
        setExperience(res.data.reverse());
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <section id="experience" className="w-full bg-white pt-10 md:pt-16 px-6 md:px-20 pb-20 overflow-x-hidden">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        
        <div className="mb-16">
          <h2 className="text-2xl md:text-5xl font-black text-gray-900 tracking-tighter uppercase leading-tight">
           Work Experience
            <span className="text-red-600 ml-1">_</span>
          </h2>
          <p className="text-gray-400 font-bold tracking-[0.2em] uppercase text-sm mt-2">
            Professional Journey & Milestones
          </p>
        </div>

        
        <div className="max-w-4xl relative ml-4 md:ml-10">
          <div className="absolute left-0 top-2 w-[2px] h-full bg-blue-200">
          </div>
          <div className="flex flex-col gap-10">
            {experience.map((exp, idx) => (
              <div key={exp.id || idx} className="relative pl-8">
                
                {/* Timeline */}
                <div className="absolute left-[-5px] top-2 w-3 h-3 bg-blue-500 rounded-full border-2 border-white">
                </div>
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-1">

                  
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 leading-tight">
                      {exp.position}
                    </h3>
                    <p className="text-gray-500 font-semibold italic text-base">
                      {exp.company}
                    </p>
                  </div>

                  <span className="text-gray-800 text-sm font-medium md:text-right min-w-[150px]">
                    {exp.duration}
                  </span>
                </div>

                <div className="mt-3">
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed whitespace-pre-line">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-20 p-8 bg-gray-50 rounded-3xl border border-gray-100 inline-block shadow-inner">
          <p className="text-gray-600 text-base font-medium italic">
            Explore more about me through my Resume Profile.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;