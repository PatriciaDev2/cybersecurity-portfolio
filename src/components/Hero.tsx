
export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-24 bg-black">
      <div className="max-w-5xl text-center hero-enter">
        <p className="text-pink-400 tracking-[0.3em] text-xs md:text-sm mb-8">
          ARTIFICIAL INTELLIGENCE • SOFTWARE • CYBERSECURITY
        </p>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 hero-glow">
          Patricia Jimenez
        </h1>
        <h2 className="text-2xl md:text-4xl text-pink-400 mb-8">
          AI &amp; Software Developer
        </h2>
        <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-8">
          Developing intelligent applications, building responsive websites, and exploring the intersection of artificial intelligence, software engineering, and cybersecurity.
        </p>
        <div className="flex flex-wrap justify-center gap-5 mt-12">
          <a href="#projects" className="bg-pink-400 text-black px-8 py-3 rounded-xl font-semibold hover:bg-pink-300 transition">
            View Projects
          </a>
          <a href="/Patricia_Jimenez_Resume.pdf" target="_blank" rel="noopener noreferrer" className="border border-pink-400 px-8 py-3 rounded-xl hover:bg-pink-400 hover:text-black transition">
            View Resume
          </a>
        </div>
        <a href="#about" aria-label="About Me" className="inline-block text-pink-400 text-3xl mt-16">↓</a>
      </div>
    </section>
  );
}
