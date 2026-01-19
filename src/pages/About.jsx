export default function About() {
  return (
    <section
      id="about"
      className="bg-[#0f172a] text-gray-300 py-20"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-100 mb-6">
          About <span className="text-violet-400">Me</span>
        </h2>

        {/* Content */}
        <p className="max-w-3xl leading-relaxed text-gray-400">
          I’m a passionate <span className="text-gray-200 font-medium">React Frontend Developer</span>
          focused on building modern, responsive, and user-friendly web
          applications. I enjoy turning complex ideas into clean and
          intuitive interfaces using <span className="text-gray-200">React</span> and
          <span className="text-gray-200"> Tailwind CSS</span>.
          <br /><br />
          My goal is to deliver high-quality websites that are fast,
          accessible, and visually appealing — helping businesses grow
          online.
        </p>

      </div>
    </section>
  );
}