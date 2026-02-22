import { motion } from "framer-motion";

const ServiceCard = ({ service }) => {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="p-2 border border-gray-100 rounded-2xl hover:shadow-md transition-all duration-300 bg-white group relative"
    >
      <div
        className={`absolute top-0 right-0 w-20 h-20 -mr-10 -mt-10 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${service.bgColor}`}
      ></div>

      <div
        className={`text-2xl mb-4 ${service.bgColor} w-20 h-20 flex items-center justify-center rounded-xl group-hover:scale-105 transition-all duration-300`}
      >
        <span className={service.color}>{service.icon}</span>
      </div>

      <h3 className="text-3xl font-bold text-gray-900 mb-2">
        {service.title}
      </h3>

      <p className="text-gray-500 text-lg leading-relaxed mb-4">
        {service.description}
      </p>

      <div className="flex flex-wrap gap-2">
        {service.tags.map((tag, i) => (
          <span
            key={i}
            className="text-[15px] font-bold uppercase px-2 py-1 rounded-md bg-gray-50 text-gray-400"
          >
            #{tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

export default ServiceCard;
