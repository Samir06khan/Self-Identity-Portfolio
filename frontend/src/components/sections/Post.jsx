import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from "framer-motion";
import PostCard from '../ui/PostCard'; 

const Post = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('http://127.0.0.1:8000/api/posts/')
            .then(res => {
                setPosts(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    return (
        <section id="post" className="w-full h-auto bg-white pt-24 md:pt-12 px-4 md:px-20 pb-20 overflow-x-hidden">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
               
                <div className="mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tighter uppercase leading-tight">
                        Latest Posts
                        <span className="text-red-600 ml-1">_</span>
                    </h2>
                    <p className="text-gray-400 font-bold tracking-[0.15em] md:tracking-[0.2em] uppercase text-[10px] md:text-sm mt-2">
                        Thoughts, Tutorials & Tech Insights
                    </p>
                </div>

                {loading ? (
                    <div className="p-10 md:p-20 text-center font-black uppercase text-gray-400 animate-pulse text-sm md:text-base">
                        Loading...
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                        {posts.length > 0 ? (
                            posts.map((item, idx) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex flex-col"
                                >
                                    <PostCard post={item} />
                                    
                                    <div className="mt-3 px-1">
                                        <p className="text-red-600 font-black text-[10px] md:text-xs uppercase tracking-widest">
                                            No posts found. Check back later!
                                        </p>
                                    </div>
                                </motion.div>
                            ))
                        ) : (
                            
                            <div className="col-span-full py-12 md:py-20">
                                <div className="p-6 md:p-8 bg-gray-50 rounded-2xl md:rounded-3xl border border-gray-100 inline-block shadow-inner mx-auto">
                                    <p className="text-gray-600 text-xs md:text-sm font-bold italic uppercase tracking-widest">
                                        Stay tuned for more updates.
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </motion.div>
        </section>
    );
};

export default Post;