export default function Home() {
  return (
    <section id="home" className="relative min-h-screen flex items-center text-white">
      
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/bg.jpg')" }}
      ></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">

          {/* Intro */}
          <p className="text-violet-400 text-lg mb-2">
            Hi, I’m
          </p>

          {/* Name */}
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-100">
            Dilli <span className="text-violet-400">Sravani</span>
          </h1>

          {/* Role */}
          <h2 className="text-xl md:text-2xl text-gray-300 mb-6">
            React Frontend Developer
          </h2>

          {/* Description */}
          <p className="text-white-400 leading-relaxed mb-8">
            I build modern, responsive, and high-quality web applications
            using React, Tailwind CSS, and modern frontend tools.
            Focused on clean UI, performance, and user experience.
          </p>

          {/* Buttons */}
          <div className="flex gap-4">
            <a
              href="#projects"
              className="bg-violet-500 hover:bg-violet-600 text-white px-6 py-3 rounded-lg transition"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="border border-gray-500 text-gray-300 hover:border-violet-400 hover:text-white px-6 py-3 rounded-lg transition"
            >
              Contact Me
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}