const projects = [
  {
    title: "Python Port Scanner",
    category: "Cybersecurity Tool",
    description:
      "Python security tool exploring network discovery, port scanning, and TCP connections.",
    stack:
      "Python • Networking • TCP/IP",
    github:
      "https://github.com",
  },

  {
    title: "BorderlandGlow",
    category: "Mobile Application",
    description:
      "A personalized skincare application focused on user experience, recommendations, and modern mobile development.",
    stack:
      "React Native • JavaScript • UI/UX",
    github:
      "https://github.com",
  },

  {
    title: "Business Website Development",
    category: "Web Development",
    description:
      "Responsive websites created with modern design principles and professional user experiences.",
    stack:
      "Next.js • TypeScript • Tailwind CSS",
    github:
      "https://github.com",
  },

  {
    title: "Cybersecurity Portfolio",
    category: "Personal Project",
    description:
      "A professional portfolio showcasing cybersecurity learning, software development, and technical growth.",
    stack:
      "Next.js • TypeScript • Git",
    github:
      "https://github.com",
  },
];


export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-6 max-w-6xl mx-auto"
    >

      <h2 className="text-4xl font-bold mb-10">
        Featured Projects
      </h2>


      <div className="grid md:grid-cols-2 gap-8">

        {projects.map((project) => (

          <div
            key={project.title}
            className="bg-gray-950 border border-gray-800 rounded-2xl p-8 hover:border-cyan-400 transition"
          >

            <p className="text-cyan-400 mb-3">
              {project.category}
            </p>


            <h3 className="text-2xl font-bold mb-4">
              {project.title}
            </h3>


            <p className="text-gray-300 mb-5">
              {project.description}
            </p>


            <p className="text-gray-500 mb-6">
              {project.stack}
            </p>


            <a
              href={project.github}
              target="_blank"
              className="text-cyan-400 hover:underline"
            >
              View GitHub →
            </a>


          </div>

        ))}

      </div>

    </section>
  );
}