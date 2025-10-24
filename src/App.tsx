import { useEffect, useState } from 'react';

function App() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add('dark'); else root.classList.remove('dark');
  }, [dark]);

  const projects = [
    {
      title: 'Dynamic Recipes App',
      desc: 'A responsive React SPA with search, filters and saved favorites. Built with React and localStorage for fast interactions.',
      tech: ['React', 'Tailwind', 'LocalStorage'],
      link: '#',
    },
    {
      title: 'Portfolio CMS (Headless)',
      desc: 'A lightweight headless CMS demo that syncs markdown content to a static site — ideal for fast updates and SEO.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      link: '#',
    },
    {
      title: 'Interactive UI Library',
      desc: 'Small collection of reusable UI components (cards, modals, loaders) with accessibility in mind.',
      tech: ['React', 'Bootstrap', 'ARIA'],
      link: '#',
    },
  ];

  const skills = [
    { name: 'HTML', level: 95 },
    { name: 'CSS / Tailwind', level: 92 },
    { name: 'JavaScript', level: 88 },
    { name: 'React.js', level: 86 },
    { name: 'Bootstrap', level: 85 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-850 dark:to-gray-950 transition-colors duration-700 text-gray-900 dark:text-gray-100">
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center shadow-lg">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
              <path d="M4 7C4 5.34315 5.34315 4 7 4H17C18.6569 4 20 5.34315 20 7V17C20 18.6569 18.6569 20 17 20H7C5.34315 20 4 18.6569 4 17V7Z" stroke="white" strokeWidth="0"/>
              <text x="12" y="16" textAnchor="middle" fontSize="10" fill="white" fontWeight="700">SG</text>
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-semibold">Salwa Gamal</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">Front-end Developer — Responsive, expressive interfaces</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#about" className="hover:underline">About</a>
            <a href="#projects" className="hover:underline">Projects</a>
            <a href="#skills" className="hover:underline">Skills</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>

          <button
            onClick={() => setDark(!dark)}
            aria-label="Toggle dark mode"
            className="rounded-full p-2 flex items-center gap-2 bg-white/60 dark:bg-gray-800/60 backdrop-blur shadow-sm hover:scale-105 transform transition"
          >
            {dark ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" fill="currentColor" /></svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.8 1.42-1.42zM1 13h3v-2H1v2zm10 8h2v-3h-2v3zM17.24 19.16l1.79 1.8 1.41-1.41-1.8-1.79-1.4 1.4zM20 13h3v-2h-3v2zM3.51 6.74L1.1 4.33 2.52 2.92l2.41 2.41-1.42 1.41zM12 6a6 6 0 100 12 6 6 0 000-12z" fill="currentColor"/></svg>
            )}
            <span className="hidden sm:inline text-xs">{dark ? 'Dark' : 'Light'}</span>
          </button>

          <a href="#contact" className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm shadow-md hover:opacity-95 transform hover:-translate-y-0.5 transition">
            Contact Me
          </a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6">
        {/* HERO */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-12">
          <div>
            <p className="uppercase text-sm tracking-wider text-pink-600 dark:text-pink-400 font-medium">Hello — I'm Salwa</p>
            <h2 className="mt-3 text-4xl md:text-5xl font-extrabold leading-tight">I build modern, responsive front-end experiences <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-purple-600">with personality</span>.</h2>
            <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-xl">I'm a Front-end Developer from Egypt with a degree in Information Systems. I craft fast, accessible interfaces using HTML, CSS, JavaScript, and React. I also work with Bootstrap and Tailwind to make responsive designs that feel polished on every device.</p>

            <div className="mt-6 flex gap-4 items-center">
              <a href="#projects" className="inline-flex items-center gap-2 bg-white dark:bg-gray-800 px-4 py-3 rounded-lg shadow hover:scale-105 transition">See Projects</a>
              <a href="mailto:salwa214@gmail.com" className="inline-flex items-center gap-2 text-sm text-pink-600 dark:text-pink-400"></a>
            </div>

            <div className="mt-6 flex gap-4 items-center text-sm text-gray-600 dark:text-gray-400">
              <span>Based in Cairo, Egypt</span>
              <span className="mx-2">•</span>
              <span>Graduate of Information Systems</span>
            </div>

            <div className="mt-6 flex gap-3">
              <a className="group" href="#" aria-label="Instagram" target="_blank" rel="noreferrer">
                <div className="p-2 rounded-lg bg-white/60 dark:bg-gray-800/60 transform group-hover:-translate-y-1 transition shadow">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
              </a>
              <a className="group" href="#" aria-label="Facebook" target="_blank" rel="noreferrer">
                <div className="p-2 rounded-lg bg-white/60 dark:bg-gray-800/60 transform group-hover:-translate-y-1 transition shadow">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M18 2h-3a4 4 0 00-4 4v3H8v4h3v7h4v-7h3l1-4h-4V6a1 1 0 011-1h3V2z" fill="currentColor"/></svg>
                </div>
              </a>
              <a className="group" href="#" aria-label="Telegram" target="_blank" rel="noreferrer">
                <div className="p-2 rounded-lg bg-white/60 dark:bg-gray-800/60 transform group-hover:-translate-y-1 transition shadow">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M22 2L2 9l6 2 2 7 3-5 6 4 3-15z" fill="currentColor"/></svg>
                </div>
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute -inset-6 blur-3xl opacity-30 dark:opacity-40" style={{ background: 'linear-gradient(135deg,#ff7ab6 0%, #7c5cff 60%)', transform: 'rotate(6deg)' }} />

            <div className="relative bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-2xl transform hover:scale-102 transition-all">
              <div className="h-60 md:h-72 w-full rounded-lg overflow-hidden">
                <img
                  src="src/assets/IMG-20250922-WA0003.jpg" // <<< استبدلي هنا باللينك الحقيقي لصورتك
                  // alt="My work preview"
                  className=" h-full object-cover"
                  style={{width:"500px"}
                  }
                />
              </div>

              <div className="mt-4">
                <h3 className="text-lg font-semibold">Selected Project — Dynamic Recipes</h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Explore a full demo of a responsive React app that focuses on search, filters, and performance optimizations.</p>

                <div className="mt-4 flex gap-3">
                  <a href="#" className="text-sm px-3 py-2 rounded-md bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow hover:opacity-95">Live</a>
                  <a href="#" className="text-sm px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700">Source</a>
                </div>
              </div>
            </div> {/* end inner card */}
          </div> {/* end relative */}
        </section>

        {/* ... بقية الصفحة كما هي ... */}

        {/* PROJECTS */}
        <section id="projects" className="py-12">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm text-pink-600 uppercase font-medium">Work</h4>
              <h3 className="text-2xl font-bold mt-2">Selected Projects</h3>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, idx) => (
              <article key={idx} className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow hover:shadow-lg transform hover:-translate-y-1 transition">
                <div className="h-36 rounded-lg overflow-hidden bg-gradient-to-br from-pink-50 to-purple-50 dark:from-gray-800 flex items-center justify-center">
                 <img src="src/assets/real.png" alt="" />
                 
                
                </div>
                <h5 className="mt-4 font-semibold">{p.title}</h5>
                
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{p.desc}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="text-xs px-2 py-1 rounded-md border border-gray-200 dark:border-gray-700">{t}</span>
                  ))}
                </div>
                <div className="mt-4 flex gap-3">
                  
                  <a href={p.link} className="text-sm px-3 py-2 rounded-md bg-gradient-to-r from-pink-500 to-purple-600 text-white">View</a>
                  <a href={p.link} className="text-sm px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700">Details</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="py-12">
          <h4 className="text-sm text-pink-600 uppercase font-medium">Skills</h4>
          <h3 className="text-2xl font-bold mt-2">What I work with</h3>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div>
              {skills.map((s) => (
                <div key={s.name} className="mb-4">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">{s.name}</span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">{s.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-3 overflow-hidden">
                    <div className="h-3 rounded-full transition-all" style={{ width: `${s.level}%`, background: 'linear-gradient(90deg,#ff7ab6,#7c5cff)' }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg p-5 shadow-sm">
              <h5 className="font-semibold">Approach</h5>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">I focus on clean markup, semantic HTML, performance and accessible interactions. I like to prototype quickly and iterate based on user feedback. My work emphasizes visual storytelling — using subtle motion, gradients, and a clear information hierarchy to guide attention.</p>

              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="text-center">
                  <div className="text-2xl font-bold">100%</div>
                  <div className="text-xs text-gray-500">Responsive</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">95%</div>
                  <div className="text-xs text-gray-500">Performance</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">90%</div>
                  <div className="text-xs text-gray-500">Accessibility</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-12">
          <div className="max-w-3xl">
            <h4 className="text-sm text-pink-600 uppercase font-medium">Get in touch</h4>
            <h3 className="text-2xl font-bold mt-2">Let's build something great together</h3>
            <p className="mt-3 text-gray-600 dark:text-gray-300">I'm available for freelance projects and collaborations. Send me an email or message on social media — I usually reply within a day.</p>

            <div className="mt-6 grid md:grid-cols-2 gap-6">
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); window.location.href = 'mailto:salwa214@gmail.com?subject=Portfolio%20Contact&body=Hi%20Salwa,'; }}>
                <input className="w-full rounded-lg border border-gray-200 dark:border-gray-700 px-4 py-3 bg-white dark:bg-gray-900" placeholder="Your name" required />
                <input className="w-full rounded-lg border border-gray-200 dark:border-gray-700 px-4 py-3 bg-white dark:bg-gray-900" placeholder="Your email" type="email" required />
                <textarea rows={4} className="w-full rounded-lg border border-gray-200 dark:border-gray-700 px-4 py-3 bg-white dark:bg-gray-900" placeholder="Message" required />
                <button type="submit" className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-3 rounded-lg">Send message</button>
              </form>

              <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                <h5 className="font-semibold">Contact</h5>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Email: <a href="mailto:salwa214@gmail.com" className="text-pink-600 dark:text-pink-400">salwa214@gmail.com</a></p>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Location: Cairo, Egypt</p>

                <div className="mt-4 flex gap-3">
                  <a href="#" className="text-sm px-3 py-2 rounded-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">Instagram</a>
                  <a href="#" className="text-sm px-3 py-2 rounded-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">Facebook</a>
                  <a href="#" className="text-sm px-3 py-2 rounded-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">Telegram</a>
                </div>

                <p className="mt-4 text-xs text-gray-500">Feel free to mention Bolt if you're sending a message about hosting or deployment — I'll guide you through the process.</p>
              </div>
            </div>
          </div>
        </section>

        <footer className="py-8 text-center text-sm text-gray-500">© {new Date().getFullYear()} Salwa Gamal — Front-end Developer. Built with care.</footer>
      </main>

      {/* small floating CTA */}
      <a href="#contact" className="fixed right-6 bottom-6 hidden sm:inline-flex items-center gap-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-3 rounded-full shadow-lg hover:scale-105 transition">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M21 10a1 1 0 00-1-1h-6V3a1 1 0 00-1-1H9a1 1 0 00-1 1v6H2a1 1 0 00-1 1v2a1 1 0 001 1h6v6a1 1 0 001 1h4a1 1 0 001-1v-6h6a1 1 0 001-1v-2z" fill="currentColor"/></svg>
        <span>Hire me</span>
      </a>
    </div>
  );
}

export default App;
