import { motion } from "framer-motion";
import ServicesCard from "../ui/ServiceCard";

const services = [
  {
    title: "Web Development",
    description: "I develop responsive full-stack web applications using React.js and Django. I emphasize performance, clean code structure, and smooth communication between frontend and backend systems.",
    icon: "💻",
    color: "text-blue-500",
    bgColor: "bg-blue-50",
    tags: ["Python", "React.js", "Django", "Tailwind CSS", "Vite"]
  },
  {
    title: "Database Design",
    description: "I design structured and scalable databases using data modeling, normalization, and query optimization to ensure performance and reliability.",
    icon: "🗄️",
    color: "text-emerald-500",
    bgColor: "bg-emerald-50",
    tags: ["MySQL", "Data Modeling", "Optimization", "ADLS Gen2"]
  },
  {
    title: "API Development",
    description: "I design and build secure RESTful APIs with structured routing, validation, authentication, and error handling. I ensure efficient data exchange, scalability, and maintainable backend architecture for modern web applications.",
    icon: "🗺️",
    color: "text-purple-500",
    bgColor: "bg-purple-50",
    tags: ["REST APIs", "Python", "Axios", "Backend Logic"]
  },
  {
    title: "Data Engineering",
    description: "Building automated ETL pipelines and orchestrating data workflows in Azure.",
    icon: "⚙️",
    color: "text-orange-500",
    bgColor: "bg-orange-50",
    tags: ["Azure ADF", "ETL", "Cloud Architecture", "JSON"]
  }
];

const Services = () => {
  return (
    <section 
      id="services"
      className="w-full min-h-screen bg-white pt-24 md:pt-16 px-6 md:px-20 pb-20 overflow-x-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        
      <div className="mb-16">
        <h2 className="text-2xl md:text-5xl font-black text-gray-900 tracking-tighter uppercase leading-tight">
          My Services
          <span className="text-red-600 ml-1">_</span>
        </h2>

        <p className="text-gray-400 font-bold tracking-[0.2em] uppercase text-sm mt-2">
          Colorful Solutions for Modern Problems
        </p>
      </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {services.map((service, idx) => (
            <ServicesCard key={idx} service={service} />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Services;