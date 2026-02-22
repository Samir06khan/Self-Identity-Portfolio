import { motion } from "framer-motion";

const PostCard = ({ post }) => {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="group bg-white border-2 border-gray-900 p-6 rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(220,38,38,0.2)] transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-4">
        <p className="text-[10px] font-black bg-black text-white px-2 py-1 rounded uppercase tracking-widest">
          {new Date(post.created_at).toLocaleDateString()}
        </p>
        <span className="h-[2px] w-8 bg-red-600"></span>
      </div>
      
      <h3 className="text-2xl font-black uppercase mb-3 leading-tight tracking-tight text-gray-900 group-hover:text-red-600 transition-colors">
        {post.title}
      </h3>
      
      <p className="text-sm font-bold text-gray-500 mb-6 line-clamp-3 leading-relaxed">
        {post.summary}
      </p>
      
      <div className="flex items-center justify-between">
        <button className="text-xs font-black uppercase border-b-4 border-red-600 pb-1 hover:text-red-600 transition-all">
          Read Article →
        </button>
        
      </div>
    </motion.div>
  );
};

export default PostCard;




