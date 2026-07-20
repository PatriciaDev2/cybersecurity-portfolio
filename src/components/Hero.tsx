export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 bg-black">

      <div className="max-w-5xl text-center">

        <p className="text-cyan-400 tracking-[0.4em] text-sm mb-6">
          CYBERSECURITY • SOFTWARE DEVELOPMENT • TECHNOLOGY
        </p>


        <h1 className="text-6xl md:text-7xl font-bold mb-6">
          Patricia Jimenez
        </h1>


        <h2 className="text-3xl md:text-4xl text-gray-300 mb-8">
          Junior Cybersecurity Analyst
        </h2>


        <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-8">
          Security-focused developer building practical tools,
          applications, and projects while expanding knowledge in
          cybersecurity, networking, Python automation, and secure
          software development.
        </p>


        <div className="flex flex-wrap justify-center gap-5 mt-12">


          <a
            href="#projects"
            className="bg-cyan-400 text-black px-8 py-3 rounded-xl font-semibold hover:scale-105 transition"
          >
            View Projects
          </a>


          <a
            href="/Patricia_Jimenez_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-cyan-400 px-8 py-3 rounded-xl hover:bg-cyan-400 hover:text-black transition"
          >
            View Resume
          </a>


        </div>

      </div>

    </section>
  );
}
