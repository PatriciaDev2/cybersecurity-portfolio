
export default function About() {
  return (
    <section id="about" className="py-28 px-6 max-w-5xl mx-auto">
      <p className="text-pink-400 tracking-widest text-xs mb-4">ABOUT ME</p>
      <h2 className="text-4xl md:text-5xl font-bold mb-10">Beyond the code.</h2>
      <div className="space-y-6 text-gray-300 text-lg leading-8">
        <p>
          My background in technology began with independently studying programming, software architecture, and application development. Over the past three years, I have applied that knowledge to developing websites, building applications, and solving complex technical problems.
        </p>
        <p>
          My technical interests extend beyond software development into artificial intelligence, model behavior, algorithms, network infrastructure, and cybersecurity. I have hands-on experience evaluating AI-generated code, analyzing software functionality, debugging applications, and identifying technical inconsistencies.
        </p>
        <p>
          I am now pursuing a bachelor&apos;s degree in Artificial Intelligence at Southern New Hampshire University while working toward a cybersecurity certification. My goal is to combine my independent development experience with formal education to build intelligent, reliable, and secure software systems.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-14 pt-10 border-t border-pink-950 text-center">
        <div>
          <h3 className="text-3xl font-bold text-pink-400">3+ Years</h3>
          <p className="text-gray-400 text-sm mt-3">Hands-on Programming</p>
        </div>
        <div>
          <h3 className="text-3xl font-bold text-pink-400">2028</h3>
          <p className="text-gray-400 text-sm mt-3">Expected AI Degree</p>
        </div>
        <div>
          <h3 className="text-3xl font-bold text-pink-400">2027</h3>
          <p className="text-gray-400 text-sm mt-3">Expected Cybersecurity Certification</p>
        </div>
      </div>
    </section>
  );
}
