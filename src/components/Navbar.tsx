
export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-lg border-b border-pink-950/50">
      <div className="max-w-6xl mx-auto px-5 py-5 flex flex-col sm:flex-row justify-between items-center gap-4">
        <a href="#" className="text-xl font-bold">
          Patricia Jimenez<span className="text-pink-400">.</span>
        </a>
        <div className="flex gap-5 md:gap-7 text-sm text-gray-300">
          <a href="#about" className="hover:text-pink-400 transition">About</a>
          <a href="#skills" className="hover:text-pink-400 transition">Skills</a>
          <a href="#projects" className="hover:text-pink-400 transition">Projects</a>
          <a href="#contact" className="hover:text-pink-400 transition">Contact</a>
        </div>
      </div>
    </nav>
  );
}
