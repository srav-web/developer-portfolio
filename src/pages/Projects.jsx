import React from "react";
import dashboardImg from "../assets/dashboard.png";
import parlourImg from "../assets/parlour.png";
import landingImg from "../assets/landing.png";

const projects = [
  {
    title: "Admin Dashboard",
    description:
      "Responsive admin dashboard with charts, cards and modern UI using React and Tailwind CSS.",
    image: dashboardImg,
    live: "https://696dc6ab3778903b97fafd04--admin-dashboard-tailwind.netlify.app/",
    github: "https://github.com/srav-web/Admin-dashboard-Reactjs",
  },
  {
    title: "Parlour Website",
    description:
      "Modern beauty parlour website with clean layout, smooth scrolling and responsive design.",
    image: parlourImg,
    live: "https://696dcae7e019cc5485b4763e--parlour-website-2026.netlify.app/",
    github: "https://github.com/srav-web/parlour-website-2026",
  },
  {
    title: "Landing Page",
    description:
      "High-converting landing page with CTA sections and mobile-first design.",
    image: landingImg,
    live: "https://696c72d6795263bf0da95261--react-landingpage-2026.netlify.app/",
    github: "https://github.com/srav-web/React-landingpage-2026",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen bg-gradient-to-b from-[#0b0f1a] to-[#111827] text-white py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-14">
          My <span className="text-violet-400">Projects</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-[#0f172a] rounded-xl overflow-hidden shadow-lg hover:shadow-violet-500/20 transition duration-300 flex flex-col"
            >
              {/* IMAGE (EQUAL HEIGHT) */}
              <div className="h-52 w-full overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* CONTENT */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-6 flex-grow">
                  {project.description}
                </p>

                {/* BUTTONS */}
                <div className="flex gap-4 mt-auto">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-center bg-violet-500 hover:bg-violet-600 text-white py-2 rounded-md text-sm font-medium transition"
                  >
                    Live Demo
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-center border border-gray-600 hover:border-violet-400 py-2 rounded-md text-sm font-medium transition"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;