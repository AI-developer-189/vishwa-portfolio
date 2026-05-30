import { motion } from 'framer-motion'

/* ── Grouped skills ── */
const skillGroups = [
  {
    category: 'Languages',
    color: 'blue',
    skills: [
      { label: 'Java',   logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
      { label: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
    ],
  },
  {
    category: 'Web Development',
    color: 'cyan',
    skills: [
      { label: 'HTML5',   logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
      { label: 'CSS3',    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
      { label: 'React',   logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { label: 'Next.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
      { label: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { label: 'Express', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
      { label: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
    ],
  },
  {
    category: 'AI / ML Toolkits',
    color: 'violet',
    skills: [
      { label: 'TensorFlow',   logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg' },
      { label: 'Keras',        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/keras/keras-original.svg' },
      { label: 'Scikit-Learn', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg' },
      { label: 'Jupyter',      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg' },
    ],
  },
  {
    category: 'Tools & Platforms',
    color: 'fuchsia',
    skills: [
      { label: 'Git',      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
      { label: 'GitHub',   logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
      { label: 'VS Code',  logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
      { label: 'Power BI', logo: 'https://img.icons8.com/color/96/power-bi.png' },
      { label: 'Netlify',  logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/netlify/netlify-original.svg' },
      { label: 'FastAPI',  logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' },
    ],
  },
]

const colorMap = {
  blue:    { border: 'rgba(59,130,246,0.3)',  bg: 'rgba(59,130,246,0.07)',  text: '#93c5fd', glow: 'rgba(59,130,246,0.15)'   },
  cyan:    { border: 'rgba(79,209,255,0.3)',  bg: 'rgba(79,209,255,0.07)',  text: '#67e8f9', glow: 'rgba(79,209,255,0.15)'   },
  violet:  { border: 'rgba(149,82,255,0.3)', bg: 'rgba(149,82,255,0.07)', text: '#c4b5fd', glow: 'rgba(149,82,255,0.15)'  },
  fuchsia: { border: 'rgba(192,38,211,0.3)', bg: 'rgba(192,38,211,0.07)', text: '#f0abfc', glow: 'rgba(192,38,211,0.12)'  },
}

function SkillCard({ skill, index, glow }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      whileHover={{ y: -4, scale: 1.04 }}
      className="flex flex-col items-center gap-2.5 rounded-2xl p-4 cursor-default transition-all duration-300"
      style={{
        background: 'rgba(12,10,24,0.7)',
        border: '1px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(10px)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = `0 0 20px ${glow}`
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = 'none'
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
      }}
    >
      <img
        src={skill.logo}
        alt={skill.label}
        className="h-9 w-9 object-contain"
        draggable="false"
      />
      <p className="text-center text-[10px] font-medium uppercase tracking-[0.2em] text-slate-400">
        {skill.label}
      </p>
    </motion.div>
  )
}

export default function AboutSkills() {
  return (
    <section id="about" className="relative px-6 py-24 lg:px-8">
      {/* background blobs */}
      <div className="pointer-events-none absolute left-0 top-16 h-64 w-64 rounded-full bg-violet-500/5 blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-24 h-64 w-64 rounded-full bg-blue-500/5 blur-3xl" />

      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">

        {/* ═══ LEFT — About + Education ═══ */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="space-y-8"
        >
          {/* About text */}
          <div className="max-w-xl">
            <p className="text-3xl font-bold text-white">
              About <span className="text-neon-purple">Me</span>
            </p>
            <p className="mt-4 max-w-xl text-base leading-8 text-slate-300">
              An enthusiastic learner studying B.Tech Artificial Intelligence
              and Data Science at Kongu Engineering College. Passionate about
              applying technology to solve real-world problems, data-driven
              problem solving, and creative thinking.
            </p>
            <p className="mt-4 text-base leading-8 text-slate-400">
              CGPA 7.82 | MongoDB Associate Developer | Java-SE-17 Developer
              Certified. Building impactful full-stack and AI projects.
            </p>
          </div>

          {/* Education cards */}
          <div className="grid gap-4">

            {/* College */}
            <div className="glass-panel overflow-hidden rounded-[2rem]">
              <img
                draggable="false"
                src="college.jpeg"
                alt="Kongu Engineering College"
                className="h-48 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white">
                  B.Tech Artificial Intelligence &amp; Data Science
                </h3>
                <p className="mt-2 text-slate-300">Kongu Engineering College, Perundurai</p>
                <p className="mt-2 text-sm uppercase tracking-[0.3em] text-slate-500">2023–2027 | Pursuing</p>
                <p className="mt-1 text-xs uppercase tracking-[0.3em] text-slate-500">CGPA: 7.82</p>
              </div>
            </div>

            {/* School */}
            <div className="glass-panel overflow-hidden rounded-[2rem]">
              <img
                draggable="false"
                src="school.png"
                alt="School"
                className="h-48 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white">
                  Higher Secondary Education (HSC)
                </h3>
                <p className="mt-2 text-slate-300">VIDHYA VIKASHNI Matric Higher Secondary School, Tiruppur</p>
                <p className="mt-2 text-sm uppercase tracking-[0.3em] text-slate-500">2022–2023 | Completed</p>
                <p className="mt-1 text-xs uppercase tracking-[0.3em] text-slate-500">Percentage: 85.5%</p>
              </div>
            </div>

          </div>

          {/* Certifications */}
          <div className="glass-panel rounded-[2rem] p-6">
            <p className="text-2xl font-semibold text-white">Certifications</p>
            <p className="mt-3 text-sm uppercase tracking-[0.3em] text-slate-500">
              Java-SE-17 Developer &nbsp;•&nbsp; MongoDB Associate Developer
            </p>
          </div>
        </motion.div>

        {/* ═══ RIGHT — Skills Grid ═══ */}
        <motion.div
          id="skills"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: 'easeOut', delay: 0.1 }}
          className="space-y-8"
        >
          <div>
            <p className="text-3xl font-bold text-white">
              Skills &amp; <span className="text-neon-purple">Technologies</span>
            </p>
            <p className="mt-2 text-sm text-slate-500">
              A curated set of tools and platforms I use to build impactful products.
            </p>
          </div>

          {/* Skill groups */}
          <div className="space-y-6">
            {skillGroups.map((group) => {
              const c = colorMap[group.color]
              return (
                <div
                  key={group.category}
                  className="rounded-2xl p-5"
                  style={{
                    background: c.bg,
                    border: `1px solid ${c.border}`,
                  }}
                >
                  {/* Category label */}
                  <p
                    className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em]"
                    style={{ color: c.text }}
                  >
                    {group.category}
                  </p>

                  {/* Skills grid */}
                  <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-4 xl:grid-cols-5">
                    {group.skills.map((skill, i) => (
                      <SkillCard
                        key={skill.label}
                        skill={skill}
                        index={i}
                        glow={c.glow}
                      />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Soft Skills */}
          <div
            className="rounded-2xl p-5"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-400">
              Soft Skills
            </p>
            <div className="flex flex-wrap gap-2">
              {['Time Management', 'Teamwork', 'Adaptability'].map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-widest text-slate-300"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Areas of Interest */}
          <div
            className="rounded-2xl p-5"
            style={{
              background: 'rgba(149,82,255,0.06)',
              border: '1px solid rgba(149,82,255,0.2)',
            }}
          >
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-violet-300">
              Areas of Interest
            </p>
            <div className="flex flex-wrap gap-2">
              {['Computer Vision', 'Deep Learning', 'Full Stack Dev', 'AI Systems'].map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-violet-500/25 bg-violet-500/10 px-4 py-1.5 text-xs uppercase tracking-widest text-violet-300"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
