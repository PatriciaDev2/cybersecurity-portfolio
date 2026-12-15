
export default function Contact() {
  return (
    <section id="contact" className="py-28 px-6 max-w-5xl mx-auto text-center">
      <p className="text-pink-400 tracking-widest text-xs mb-5">GET IN TOUCH</p>
      <h2 className="text-4xl md:text-5xl font-bold mb-6">Let&apos;s build something.</h2>
      <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-8">
        Open to opportunities in artificial intelligence, software development, and cybersecurity.
      </p>
      <a href="mailto:patriciajimenez.dev@outlook.com" className="inline-block bg-pink-400 text-black font-semibold px-9 py-4 rounded-xl mt-9 hover:bg-pink-300 transition">
        Get in touch
      </a>
      <div className="flex justify-center items-center gap-9 mt-10">
        <a href="https://github.com/PatriciaDev2" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub" className="text-pink-300 hover:text-white hover:scale-110 transition">
          <svg width="29" height="29" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.29-5.13-1.25-5.13-5.57 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.15a10.75 10.75 0 0 1 5.62 0c2.15-1.45 3.09-1.15 3.09-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.33-2.64 5.28-5.15 5.56.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75z"/>
          </svg>
        </a>
        <a href="https://www.linkedin.com/in/patricia-jimenezdev" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn" className="text-pink-300 hover:text-white hover:scale-110 transition">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2zM8 19H5V9h3zM6.5 7.7a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4zM19 19h-3v-5.5c0-1.3-.5-2-1.6-2-1.2 0-1.9.8-1.9 2V19h-3V9h3v1.3c.6-1 1.6-1.6 3-1.6 2.1 0 3.5 1.3 3.5 4.1z"/>
          </svg>
        </a>
        <a href="mailto:patriciajimenez.dev@outlook.com" aria-label="Outlook email" title="Outlook" className="text-pink-300 hover:text-white hover:scale-110 transition">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="2" y="4" width="20" height="16" rx="2"/>
            <path d="m2 6 10 7L22 6"/>
          </svg>
        </a>
      </div>
      <footer className="border-t border-pink-950 mt-20 pt-8 text-gray-500 text-sm">
        Designed &amp; developed by Patricia Jimenez © {new Date().getFullYear()}
      </footer>
    </section>
  );
}
