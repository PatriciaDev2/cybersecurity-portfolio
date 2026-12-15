
const projects = [
  {
    title: "BorderlandGlow",
    icon: "mobile",
    description: "Mobile skincare application focused on an intuitive user experience.",
    stack: "React Native • JavaScript",
  },
  {
    title: "BarBalance",
    icon: "receipt",
    description: "Point-of-sale application designed to support bar operations and transaction management.",
    stack: "React • JavaScript",
  },
  {
    title: "PropertyFlow",
    icon: "building",
    description: "Web application designed around property management workflows.",
    stack: "React • Vite",
  },
  {
    title: "Business Websites",
    icon: "globe",
    description: "Responsive business websites tailored to individual client needs.",
    stack: "Next.js • TypeScript • Tailwind CSS",
  },
  {
    title: "Python Port Scanner",
    icon: "terminal",
    description: "Python-based tool for network discovery and port analysis.",
    stack: "Python • Networking",
  },
  {
    title: "Network Security",
    icon: "shield",
    description: "Hands-on network traffic analysis and cybersecurity exercises.",
    stack: "Linux • Wireshark",
  },
];

function ProjectIcon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    mobile: "M7 2h10v20H7zM11 18h2",
    receipt: "M5 2h14v20l-3-2-4 2-4-2-3 2zM8 7h8M8 11h8M8 15h5",
    building: "M3 22V6h10v16M13 12h8v10M1 22h22M6 10h4M6 14h4M6 18h4M16 16h2",
    globe: "M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20M2 12h20M12 2c-6 5-6 15 0 20M12 2c6 5 6 15 0 20",
    terminal: "M3 4h18v16H3zM7 8l4 4-4 4m6 0h4",
    shield: "M12 2 21 6v6c0 5-9 10-9 10S3 17 3 12V6zM8 12l3 3 5-6",
  };
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-6 max-w-6xl mx-auto">
      <p className="text-pink-400 tracking-widest text-xs mb-4">SELECTED WORK</p>
      <h2 className="text-4xl md:text-5xl font-bold mb-6">Things I&apos;ve built.</h2>
      <p className="text-gray-400 mb-12">A collection of my software development and cybersecurity projects.</p>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div key={project.title} className="portfolio-card rounded-2xl p-7 flex flex-col">
            <div className="text-pink-400 mb-6"><ProjectIcon name={project.icon} /></div>
            <h3 className="text-xl font-semibold mb-4">{project.title}</h3>
            <p className="text-gray-400 leading-7 mb-6 flex-1">{project.description}</p>
            <p className="text-pink-300 text-sm">{project.stack}</p>
          </div>
        ))}
      </div>
      <div className="text-center mt-14">
        <p className="text-gray-400 mb-6">Explore my public repositories on GitHub.</p>
        <a href="https://github.com/PatriciaDev2" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 border border-pink-400 text-pink-300 rounded-xl px-8 py-3 hover:bg-pink-400 hover:text-black transition">
          View My GitHub ↗
        </a>
      </div>
    </section>
  );
}
