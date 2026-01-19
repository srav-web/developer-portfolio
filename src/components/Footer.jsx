export default function Footer() {
  return (
    <footer className="bg-[#020617] border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">

        {/* Left */}
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()}{" "}
          <span className="text-white font-medium">Dilli Sravani</span>.
          All rights reserved.
        </p>

        {/* Center */}
        <p className="text-gray-500 text-sm">
          Built with{" "}
          <span className="text-violet-400">React</span> &{" "}
          <span className="text-violet-400">Tailwind CSS</span>
        </p>

        {/* Right */}
        <div className="flex gap-4 text-gray-400 text-sm">
          <a
            href="https://github.com/"
            target="_blank"
            className="hover:text-violet-400 transition"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/"
            target="_blank"
            className="hover:text-violet-400 transition"
          >
            LinkedIn
          </a>
          <a
            href="mailto:yourmail@gmail.com"
            className="hover:text-violet-400 transition"
          >
            Email
          </a>
        </div>

      </div>
    </footer>
  );
}