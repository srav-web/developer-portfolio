export default function Navbar() {
  const links = ["home", "about", "projects", "skills", "contact"];

  return (
    <nav className="fixed top-0 w-full bg-[#020617]/80 backdrop-blur z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-white font-bold text-xl">
          Dilli<span className="text-violet-400">Sravani</span>
        </h1>

        <ul className="hidden md:flex gap-8 text-gray-300">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link}`}
                className="hover:text-violet-400 transition"
              >
                {link.charAt(0).toUpperCase() + link.slice(1)}
              </a>
            </li>
          ))}
        </ul>

      </div>
    </nav>
  );
}