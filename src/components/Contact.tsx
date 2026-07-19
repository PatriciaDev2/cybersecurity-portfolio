export default function Contact() {
  return (
    <footer
      id="contact"
      className="py-24 px-6 border-t border-gray-900 text-center"
    >

      <h2 className="text-4xl font-bold mb-6">
        Let&apos;s Connect
      </h2>


      <p className="text-gray-400 max-w-xl mx-auto leading-7">
        I am currently seeking opportunities where I can continue
        growing as a Junior Cybersecurity Analyst while contributing
        my skills in programming, problem solving, and security.
      </p>


      <div className="flex flex-wrap justify-center gap-6 mt-10">

        <a
          href="https://github.com/PatriciaDev2"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 border border-gray-700 rounded-xl hover:border-cyan-400 hover:text-cyan-400 transition"
        >
          GitHub
        </a>


        <a
          href="https://www.linkedin.com/in/patricia-jimenez-a561aa422/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 border border-gray-700 rounded-xl hover:border-cyan-400 hover:text-cyan-400 transition"
        >
          LinkedIn
        </a>


        <a
          href="mailto:patriciajimenez.dev@outlook.com"
          className="px-6 py-3 border border-gray-700 rounded-xl hover:border-cyan-400 hover:text-cyan-400 transition"
        >
          Email
        </a>

      </div>


      <p className="text-gray-600 text-sm mt-12">
        © 2026 Patricia Jimenez • Built with Next.js
      </p>


    </footer>
  );
}