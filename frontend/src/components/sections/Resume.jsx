import { useEffect } from "react";
import { useNavigate } from "react-router-dom"; 
import myResume from "../../assets/Resume.pdf"; 

const Resume = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (window.location.pathname === "/resume") {
      window.open(myResume, "_blank", "noreferrer");
      navigate("/", { replace: true });
    }
  }, [navigate]);

  return (
    <section 
      id="resume" 
      className="p-20 flex flex-col items-center justify-center bg-white px-6"
    >
      <div className="text-center">
        <p className="text-3xl font-bold uppercase tracking-widest text-black-400  mb-8">
          Check out my resume from the menu above.
        </p>
      </div>
    </section>
  );
};

export default Resume;