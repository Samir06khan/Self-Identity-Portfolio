import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState({
    submitting: false,
    info: { error: false, msg: null },
  });

  const handleOnChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, info: { error: false, msg: null } });

    try {
      await axios.post("http://127.0.0.1:8000/api/contact/", formData);
      
      setStatus({
        submitting: false,
        info: { error: false, msg: "Message sent successfully! _" },
      });
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Submit Error:", error);
      setStatus({
        submitting: false,
        info: { error: true, msg: "Something went wrong. Please try again." },
      });
    }
  };

  return (
    <section 
      id="contact"
      className="w-full h-auto bg-white pt-24 md:pt-16 px-6 md:px-20 pb-20 overflow-x-hidden"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        
        <div className="mb-16">
          <h2 className="text-2xl md:text-5xl font-black text-gray-900 tracking-tighter uppercase leading-tight">
            Get In Touch
            <span className="text-red-600 ml-1">_</span>
          </h2>
          <p className="text-gray-400 font-bold tracking-[0.2em] uppercase text-sm mt-2">
            Let's build something amazing together
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full"
          >
            <form onSubmit={handleOnSubmit} className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-500 ml-1">Name</label>
                <input
                  required
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleOnChange}
                  placeholder="Your Name"
                  className="w-full p-4 bg-gray-50 border-2 border-transparent focus:border-red-600 rounded-2xl outline-none transition-all font-bold text-gray-800"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-500 ml-1">Email</label>
                <input
                  required
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleOnChange}
                  placeholder="email@example.com"
                  className="w-full p-4 bg-gray-50 border-2 border-transparent focus:border-red-600 rounded-2xl outline-none transition-all font-bold text-gray-800"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-500 ml-1">Message</label>
                <textarea
                  required
                  name="message"
                  value={formData.message}
                  onChange={handleOnChange}
                  rows="5"
                  placeholder="How can I help you?"
                  className="w-full p-4 bg-gray-50 border-2 border-transparent focus:border-red-600 rounded-2xl outline-none transition-all font-bold text-gray-800 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={status.submitting}
                className="w-full md:w-max px-10 py-4 bg-gray-900 text-white font-black uppercase tracking-widest rounded-2xl hover:bg-red-600 transition-colors disabled:bg-gray-400 shadow-xl"
              >
                {status.submitting ? "Sending..." : "Send Message"}
              </button>

              {status.info.msg && (
                <p className={`font-bold uppercase text-xs tracking-widest mt-2 ${status.info.error ? "text-red-500" : "text-emerald-500"}`}>
                  {status.info.msg}
                </p>
              )}
            </form>
          </motion.div>

          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-10"
          >
            <div>
              <h3 className="text-base font-black text-gray-500 uppercase tracking-[0.25em] mb-6 flex items-center gap-3">
                <span className="h-[2px] w-10 bg-red-600"></span>
                Connect Directly
              </h3>
              <p className="text-gray-600 text-lg font-medium leading-relaxed">
                I'm currently open for <span className="text-gray-900 font-bold">Freelance projects</span> and full-time opportunities. If you have a question or just want to say hi, my inbox is always open!
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
                <p className="text-gray-400 text-xs font-black uppercase tracking-widest">Email me at</p>
                <p className="text-gray-800 font-black text-lg">khokharsamir8@gmail.com</p>
              </div>
              
              <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
                <p className="text-gray-400 text-xs font-black uppercase tracking-widest">Location</p>
                <p className="text-gray-800 font-black text-lg">INDIA</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-10 p-8 bg-gray-50 rounded-3xl border border-gray-100 inline-block shadow-inner">
          <p className="text-gray-600 text-base font-medium italic">
            Thanks for reaching out! I usually respond within 24 hours.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;