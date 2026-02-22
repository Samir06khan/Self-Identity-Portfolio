import { motion } from "framer-motion";

const skillsCategories = [
  {
    category: "Programming & Frontend",
    skills: [
      { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
    ],
    accent: "border-blue-200 bg-blue-50/30 text-blue-700"
  },
  {
    category: "Backend Frameworks",
    skills: [
      { name: "Django", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg" },
      { name: "FastAPI", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
      { name: "Flask", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg" },
      { name: "REST APIs" },
    ],
    accent: "border-purple-200 bg-purple-50/30 text-purple-700"
  },
  {
    category: "Databases & Cloud",
    skills: [
      { name: "SQL Server", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg" },
      { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
      { name: "Azure ADF", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" },
    ],
    accent: "border-emerald-200 bg-emerald-50/30 text-emerald-700"
  },
  {
    category: "Concepts & Tools",
    skills: [
      { name: "ETL" },
      { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
      { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
    ],
    accent: "border-orange-200 bg-orange-50/30 text-orange-700"
  }
];

const Skills = () => {
  return (
    <section id="skills"
      className="w-full h-auto bg-white pt-24 md:pt-16 px-6 md:px-20 pb-12 overflow-x-hidden"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-16">
          <h2 className="text-2xl md:text-5xl font-black text-gray-900 tracking-tighter uppercase leading-tight">
            Technologies and Frameworks
            <span className="text-red-600 ml-1">_</span>
          </h2>

          <p className="text-gray-400 font-bold tracking-[0.2em] uppercase text-sm mt-2">
            Building Scalable Backends & Data-Driven Applications
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-9 gap-y-12">
          {skillsCategories.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <h3 className="text-base font-black text-gray-500 uppercase tracking-[0.25em] mb-6 flex items-center gap-3">
                <span className="h-[2px] w-10 bg-red-600"></span>
                {item.category}
              </h3>

              <div className="flex flex-wrap gap-5">
                {item.skills.map((skill, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.08 }}
                    className={`flex items-center gap-4 px-5 py-3 rounded-2xl border-2 transition-all shadow-sm cursor-default ${item.accent} hover:shadow-lg`}
                  >
                    {skill.icon && (
                      <img
                        src={skill.icon}
                        alt={skill.name}
                        className="w-6 h-6 object-contain bg-transparent"
                      />
                    )}
                    <span className="font-extrabold text-base tracking-tight">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 p-8 bg-gray-50 rounded-3xl border border-gray-100 inline-block shadow-inner mb-10">
          <p className="text-gray-600 text-base font-medium italic">
            Visit another navigation to explore projects and experience.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;