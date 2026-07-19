const skills = [
  {
    title: "Cybersecurity",
    items: [
      "Network Security",
      "TCP/IP",
      "DNS",
      "Linux",
      "Windows Security",
      "Threat Detection",
      "OWASP Top 10",
      "Security Fundamentals",
    ],
  },

  {
    title: "Programming",
    items: [
      "Python",
      "JavaScript",
      "TypeScript",
      "Java",
      "C++",
      "SQL",
      "HTML",
      "CSS",
      "Bash",
    ],
  },

  {
    title: "Development & Tools",
    items: [
      "React",
      "React Native",
      "Next.js",
      "Node.js",
      "Tailwind CSS",
      "Git",
      "GitHub",
      "VS Code",
      "Wireshark",
      "Nmap",
    ],
  },
];


export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 px-6 max-w-6xl mx-auto"
    >

      <h2 className="text-4xl font-bold mb-10">
        Technical Skills
      </h2>


      <div className="grid md:grid-cols-3 gap-8">

        {skills.map((skill) => (

          <div
            key={skill.title}
            className="bg-gray-950 border border-gray-800 rounded-2xl p-8 hover:border-cyan-400 transition"
          >

            <h3 className="text-xl font-bold text-cyan-400 mb-6">
              {skill.title}
            </h3>


            <ul className="space-y-3 text-gray-300">

              {skill.items.map((item) => (

                <li key={item}>
                  • {item}
                </li>

              ))}

            </ul>

          </div>

        ))}

      </div>

    </section>
  );
}