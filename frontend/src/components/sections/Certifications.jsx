import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";

const Certificates = () => {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/api/certificates/");
        setCertificates(response.data);
      } catch (error) {
        console.error("Error fetching certificates:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCertificates();
  }, []);

  if (loading)
    return (
      <div className="p-20 text-center font-black uppercase tracking-widest text-gray-400 animate-pulse">
        Fetching Certificates...
      </div>
    );

  return (
    <section 
      id="achievements"
      className="w-full min-h-screen bg-white pt-24 md:pt-16 px-6 md:px-20 pb-20 overflow-x-hidden"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
  
        <div className="mb-16">
          <h2 className="text-2xl md:text-5xl font-black text-gray-900 tracking-tighter uppercase leading-tight">
            Certifications
            <span className="text-red-600 ml-1">_</span>
          </h2>
          <p className="text-gray-400 font-bold tracking-[0.2em] uppercase text-sm mt-2">
            Validating Skills & Continuous Learning
          </p>
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, idx) => (
            <motion.div
              key={cert.id || idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-gray-50 rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
                <img
                  src={cert.image} 
                  alt={cert.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  {cert.verify_url && (
                    <a 
                      href={cert.verify_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white text-xs font-black uppercase tracking-widest bg-red-600 px-4 py-2 rounded-lg"
                    >
                      Verify Link
                    </a>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex flex-col gap-1">
                  <span className="text-red-600 text-[10px] font-black uppercase tracking-[0.2em]">
                    {cert.issuer}
                  </span>
                  <h3 className="text-lg font-bold text-gray-800 leading-tight mb-2">
                    {cert.title}
                  </h3>
                  <p className="text-gray-400 text-xs font-medium italic">
                    Earned on: {new Date(cert.date_earned).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {certificates.length === 0 && (
          <p className="text-gray-400 font-bold italic">Certificates will be updated soon.</p>
        )}
        
        <div className="mt-20 p-8 bg-gray-50 rounded-3xl border border-gray-100 inline-block shadow-inner">
          <p className="text-gray-600 text-base font-medium italic">
            Actively building expertise through industry-relevant certifications and hands-on learning.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default Certificates;