import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-screen flex items-center justify-center px-6 pt-24 pb-20 lg:px-8"
    >
      {/* ── Video Background ── */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover z-0"
        style={{ filter: 'brightness(0.55)' }}
      >
        <source src="/1851190-uhd_3840_2160_25fps.mp4" type="video/mp4" />
      </video>

      {/* ── Gradient overlays ── */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/40 via-transparent to-[#05040d]/95 pointer-events-none" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-black/20 via-transparent to-black/20 pointer-events-none" />

      {/* ── Centered Content ── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.95, ease: 'easeOut' }}
        className="relative z-10 mx-auto max-w-4xl w-full flex flex-col items-center text-center space-y-7"
      >
        {/* eyebrow */}
        <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.38em] text-blue-400/80">
          <span className="inline-block h-[1px] w-8 bg-blue-400/60" />
          Building the Future
          <span className="inline-block h-[1px] w-8 bg-blue-400/60" />
        </div>

        {/* heading */}
        <h1 className="text-5xl font-black leading-tight tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl">
          I'm Vishwa A
          <br />
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
            AI &amp; Full-Stack
          </span>{' '}
          Developer
        </h1>

        {/* summary */}
        <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
          An enthusiastic learner studying B.Tech Artificial Intelligence
          and Data Science. Passionate about applying technology to solve
          real-world problems, data-driven problem solving, and creative thinking.
        </p>

        {/* quote */}
        <p className="max-w-xl text-sm italic leading-7 text-blue-200/70 border-l-2 border-blue-500/50 pl-4 text-left">
          "To Make the World a better place; learning is elegant."
        </p>

        {/* status badges */}
        <div className="flex flex-wrap justify-center gap-3 pt-1">
          {['AI & Deep Learning', 'MERN Stack', 'Computer Vision'].map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-4 py-1.5 text-xs uppercase tracking-widest text-blue-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_6px_rgba(96,165,250,0.9)]" />
              {tag}
            </span>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 px-8 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-90 shadow-[0_0_24px_rgba(79,209,255,0.3)]"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-8 py-3 text-sm font-semibold text-white transition hover:border-blue-400/40 hover:bg-white/10 backdrop-blur-sm"
          >
            Hire Me
          </a>
        </div>
      </motion.div>

      {/* ── Scroll hint ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-slate-500">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          className="h-5 w-[1px] bg-gradient-to-b from-blue-400/60 to-transparent"
        />
      </motion.div>
    </section>
  )
}
