import { FaReact, FaHtml5, FaCss3Alt, FaGitAlt } from "react-icons/fa";
import { SiTailwindcss, SiJavascript, SiNetlify } from "react-icons/si";

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#020617] text-gray-300 py-20"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-100 mb-12">
          My <span className="text-violet-400">Skills</span>
        </h2>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">

          {[
            { icon: <FaHtml5 />, name: "HTML5" },
            { icon: <FaCss3Alt />, name: "CSS3" },
            { icon: <SiJavascript />, name: "JavaScript" },
            { icon: <FaReact />, name: "React" },
            { icon: <SiTailwindcss />, name: "Tailwind CSS" },
            { icon: <FaGitAlt />, name: "Git" },
            { icon: <SiNetlify />, name: "Netlify" },
          ].map((skill, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center p-6 rounded-xl
              bg-[#020617] border border-gray-700
              hover:border-violet-400 hover:scale-105
              transition duration-300"
            >
              <div className="text-4xl text-violet-400 mb-3">
                {skill.icon}
              </div>
              <p className="text-gray-200 font-medium">
                {skill.name}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}