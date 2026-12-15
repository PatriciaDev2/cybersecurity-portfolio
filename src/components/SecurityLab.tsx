const labs = [
  {
    title: "Python Port Scanner",
    description:
      "Built a Python-based security tool to explore network scanning, ports, TCP connections, and foundational security concepts.",
    tools:
      "Python • Sockets • TCP/IP",
  },

  {
    title: "Network Security Analysis",
    description:
      "Practiced analyzing network behavior, understanding protocols, and exploring defensive security concepts.",
    tools:
      "Networking • Wireshark • Nmap",
  },

  {
    title: "Security Automation Scripts",
    description:
      "Created Python scripts focused on automation, data analysis, and improving security workflows.",
    tools:
      "Python • Automation • Bash",
  },
];


export default function SecurityLab() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto">

      <h2 className="text-4xl font-bold mb-10">
        Security Lab
      </h2>


      <div className="grid md:grid-cols-3 gap-8">

        {labs.map((lab) => (

          <div
            key={lab.title}
            className="bg-gray-950 border border-gray-800 rounded-2xl p-8 hover:border-pink-400 transition"
          >

            <h3 className="text-xl font-bold mb-4">
              {lab.title}
            </h3>


            <p className="text-gray-300 leading-7 mb-6">
              {lab.description}
            </p>


            <p className="text-pink-400 text-sm">
              {lab.tools}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}