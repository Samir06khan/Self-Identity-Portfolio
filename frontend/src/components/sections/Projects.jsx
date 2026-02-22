import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import ProjectCard from "../ui/ProjectCard";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/api/projects/");
        setProjects(response.data);
      } catch (error) {
        console.error("Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  if (loading)
    return (
      <div className="p-20 text-center font-black uppercase tracking-widest text-gray-400 animate-pulse">
        Fetching Projects...
      </div>
    );

  return (
    <section 
      id="projects"
      className="w-full bg-white pt-24 md:pt-16 px-6 md:px-20 pb-20 overflow-x-hidden"
    >
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-16">
          <h2 className="text-2xl md:text-5xl font-black text-gray-900 tracking-tighter uppercase leading-tight">
            Featured Projects
            <span className="text-red-600 ml-1">_</span>
          </h2>
          <p className="text-gray-400 font-bold tracking-[0.2em] uppercase text-sm mt-2">
            Transforming Data into Scalable Solutions
          </p>
        </div>

        <div className="flex flex-col gap-10 md:gap-12">
          {projects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              index={idx}
              project={{
                title: project.title,
                description: project.description,
                link: project.link,
                duration: project.duration,
                tech: project.tech_stack
                  ? project.tech_stack.split(",").map((s) => s.trim())
                  : [],
                type: project.project_type,
              }}
            />
          ))}
        </div>

        <div className="mt-20 p-8 bg-gray-50 rounded-3xl border border-gray-100 inline-block shadow-inner">
          <p className="text-gray-600 text-base font-medium italic">
            Explore more code on my GitHub profile.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;