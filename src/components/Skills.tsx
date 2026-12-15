
const skills = [
  {
    "title": "Programming & Scripting",
    "icon": "code",
    "items": [
      "Python",
      "C++",
      "Java",
      "JavaScript",
      "TypeScript",
      "SQL",
      "Bash",
      "Shell Scripting"
    ]
  },
  {
    "title": "Web & Application Development",
    "icon": "monitor",
    "items": [
      "HTML5",
      "CSS3",
      "React",
      "React Native",
      "Next.js",
      "Node.js",
      "Vite",
      "Tailwind CSS",
      "Responsive Design",
      "UI Development"
    ]
  },
  {
    "title": "Artificial Intelligence",
    "icon": "brain",
    "items": [
      "LLM Evaluation",
      "AI Training",
      "AI Coding Agents",
      "Model Reasoning",
      "Response Ranking",
      "Prompt Evaluation",
      "Technical Data Annotation",
      "AI Code Evaluation",
      "Model Comparison"
    ]
  },
  {
    "title": "Software Engineering",
    "icon": "layers",
    "items": [
      "Software Architecture",
      "Code Review",
      "Debugging",
      "Functional Testing",
      "Repository Analysis",
      "Version Control",
      "Dependency Management",
      "Build Troubleshooting",
      "Software Deployment"
    ]
  },
  {
    "title": "Cybersecurity",
    "icon": "shield",
    "items": [
      "Network Security",
      "Threat Analysis",
      "Risk Management",
      "Incident Analysis",
      "Access Control",
      "OWASP Top 10",
      "Least Privilege",
      "Defense in Depth",
      "Social Engineering",
      "Security Awareness"
    ]
  },
  {
    "title": "Systems & Networking",
    "icon": "network",
    "items": [
      "Linux",
      "macOS",
      "TCP/IP",
      "DNS",
      "HTTP/HTTPS",
      "IP Addressing",
      "Packet Analysis",
      "Port Scanning",
      "Network Discovery",
      "Command Line"
    ]
  },
  {
    "title": "Computer Science Foundations",
    "icon": "cpu",
    "items": [
      "Algorithms",
      "Data Structures",
      "Object-Oriented Programming",
      "Systems Thinking",
      "Compilers",
      "Interpreters",
      "Runtime Environments",
      "Binary",
      "Machine Language",
      "Assembly Fundamentals"
    ]
  },
  {
    "title": "Development Tools",
    "icon": "terminal",
    "items": [
      "Git",
      "GitHub",
      "VS Code",
      "Vercel",
      "Wireshark",
      "Nmap",
      "npm",
      "Bun",
      "cURL",
      "Xcode",
      "CLI Tools",
      "Build Environments"
    ]
  }
];

function SkillIcon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    layers: "M12 2 2 7l10 5 10-5-10-5zM2 12l10 5 10-5M2 17l10 5 10-5",
    cpu: "M6 6h12v12H6zM9 9h6v6H9zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4",

    code: "M8 6 2 12l6 6m8-12 6 6-6 6M14 4l-4 16",
    monitor: "M3 3h18v14H3zM12 17v4M7 21h10",
    brain: "M12 5C8 0 3 5 5 9c-5 3-2 9 2 9 1 5 5 3 5 0V5zm0 0c4-5 9 0 7 4 5 3 2 9-2 9-1 5-5 3-5 0",
    shield: "M12 2 21 6v6c0 5-9 10-9 10S3 17 3 12V6zM8 12l3 3 5-6",
    network: "M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM12 8v4M5 16v-4h14v4",
    terminal: "M3 4h18v16H3zM7 8l4 4-4 4m6 0h4",
  };
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6 max-w-6xl mx-auto">
      <p className="text-pink-400 tracking-widest text-xs mb-4">TECHNOLOGIES</p>
      <h2 className="text-4xl md:text-5xl font-bold mb-12">My technical toolkit.</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {skills.map((skill) => (
          <div key={skill.title} className="portfolio-card rounded-2xl p-7">
            <div className="text-pink-400 mb-5">
              <SkillIcon name={skill.icon} />
            </div>
            <h3 className="text-xl font-semibold mb-6">{skill.title}</h3>
            <div className="flex flex-wrap gap-2">
              {skill.items.map((item) => (
                <span key={item} className="text-sm px-3 py-2 rounded-lg bg-pink-400/10 text-pink-300 border border-pink-400/10">{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="portfolio-card rounded-2xl p-7 mt-8">
        <h3 className="text-lg font-semibold mb-3">Additional Technical Exposure</h3>
        <p className="text-gray-400 text-sm mb-4">Development environments and software evaluation.</p>
        <div className="flex flex-wrap gap-3">
          {["Rust", "Zig"].map((language) => (
            <span key={language} className="border border-pink-950 text-pink-300 rounded-lg px-4 py-2 text-sm">{language}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
