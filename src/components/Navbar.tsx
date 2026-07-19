export default function Navbar() {
    return (
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur border-b border-gray-900">
  
        <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
  
          <h1 className="text-xl font-bold">
            Patricia Jimenez
          </h1>
  
          <div className="flex gap-6 text-sm text-gray-300">
  
            <a
              href="#about"
              className="hover:text-cyan-400 transition"
            >
              About
            </a>
  
            <a
              href="#skills"
              className="hover:text-cyan-400 transition"
            >
              Skills
            </a>
  
            <a
              href="#projects"
              className="hover:text-cyan-400 transition"
            >
              Projects
            </a>
  
            <a
              href="#contact"
              className="hover:text-cyan-400 transition"
            >
              Contact
            </a>
  
          </div>
  
        </div>
  
      </nav>
    );
  }