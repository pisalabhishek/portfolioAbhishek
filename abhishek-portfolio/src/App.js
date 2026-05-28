import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import './index.css';

const NAV = ['About', 'Experience', 'Projects', 'Skills', 'Contact'];

const EXPERIENCE = [
  {
    role: 'Data Annotation Engineer',
    company: 'Qualitas Global',
    period: 'Mar 2026 – Present',
    tag: 'Current',
    color: '#43e97b',
    points: [
      'Annotating and labeling complex datasets to train and fine-tune large language models (LLMs) and computer vision systems.',
      'Performing quality assurance on AI-generated outputs including text, images, and multimodal data.',
      'Collaborating with ML teams to define annotation guidelines and feedback loops for model improvement.',
      'Working on GenAI evaluation tasks — assessing model responses for accuracy, safety, and instruction-following.',
    ],
  },
  {
    role: 'AI/ML Intern',
    company: 'Puneri Pattern Pvt Ltd',
    period: 'Oct 2025 – Feb 2026',
    tag: 'Completed',
    color: '#6c63ff',
    points: [
      'Performed data cleaning, preprocessing, and exploratory data analysis (EDA) on structured datasets.',
      'Built and evaluated classification models using scikit-learn for predictive analysis tasks.',
      'Applied feature engineering and model validation to improve accuracy and generalization.',
      'Developed SQL-based reports and Power BI dashboards for data-driven decision-making.',
    ],
  },
];

const PROJECTS = [
  {
    title: 'Multiple Disease Prediction',
    period: 'Nov 2025 – Dec 2025',
    desc: "ML web app predicting Diabetes, Heart Disease, and Parkinson's using scikit-learn & Streamlit.",
    tags: ['Python', 'Streamlit', 'scikit-learn', 'ML'],
    metrics: [
      { label: 'Diabetes', val: '78%' },
      { label: 'Heart', val: '88%' },
      { label: "Parkinson's", val: '92%' },
    ],
    color: '#ff6584',
    icon: '🩺',
  },
  {
    title: 'AI Resume Ranking System',
    period: 'May 2025 – Jun 2025',
    desc: 'NLP-powered system using BERT embeddings to match resumes to job descriptions with semantic similarity scoring.',
    tags: ['BERT', 'NLP', 'Streamlit', 'SVM', 'Python'],
    metrics: [
      { label: 'Accuracy', val: '85%' },
      { label: 'Models', val: '3' },
    ],
    color: '#6c63ff',
    icon: '📄',
  },
];

const SKILLS = {
  'Languages': ['Python', 'SQL', 'JavaScript', 'C++'],
  'ML / AI': ['Supervised Learning', 'Feature Engineering', 'BERT', 'Transformers', 'LLM Basics', 'NLP', 'TF-IDF'],
  'Libraries': ['scikit-learn', 'Pandas', 'NumPy', 'HuggingFace', 'spaCy', 'NLTK', 'Matplotlib'],
  'Tools': ['Power BI', 'Tableau', 'Git', 'MySQL', 'MongoDB', 'AWS', 'Streamlit'],
  'Web / Deploy': ['ReactJS', 'NodeJS', 'Streamlit', 'AWS'],
};

const CERTS = [
  { name: 'Full Stack Web Dev Bootcamp', date: 'Jan–Mar 2025' },
  { name: 'AI-ML Virtual Internship (AICTE)', date: 'Apr–Jun 2024' },
  { name: 'Python for Data Science (Coursera)', date: 'Jan–Mar 2024' },
];

function Cursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hov, setHov] = useState(false);
  useEffect(() => {
    const mv = (e) => setPos({ x: e.clientX, y: e.clientY });
    const over = (e) => { if (e.target.closest('a,button,[data-hover]')) setHov(true); };
    const out = () => setHov(false);
    window.addEventListener('mousemove', mv);
    window.addEventListener('mouseover', over);
    window.addEventListener('mouseout', out);
    return () => { window.removeEventListener('mousemove', mv); window.removeEventListener('mouseover', over); window.removeEventListener('mouseout', out); };
  }, []);
  return (
    <>
      <motion.div animate={{ x: pos.x - 4, y: pos.y - 4, scale: hov ? 1.5 : 1 }} transition={{ type: 'spring', stiffness: 500, damping: 28 }} style={{ position: 'fixed', width: 8, height: 8, borderRadius: '50%', background: '#6c63ff', zIndex: 9999, pointerEvents: 'none', top: 0, left: 0 }} />
      <motion.div animate={{ x: pos.x - 20, y: pos.y - 20, scale: hov ? 1.8 : 1, opacity: hov ? 0.6 : 0.2 }} transition={{ type: 'spring', stiffness: 200, damping: 20 }} style={{ position: 'fixed', width: 40, height: 40, borderRadius: '50%', border: '1px solid #6c63ff', zIndex: 9998, pointerEvents: 'none', top: 0, left: 0 }} />
    </>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);
  const scroll = (id) => { document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' }); setOpen(false); };
  return (
    <motion.nav initial={{ y: -60 }} animate={{ y: 0 }} style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000, padding: '1rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: scrolled ? 'rgba(10,10,15,0.92)' : 'transparent', backdropFilter: scrolled ? 'blur(12px)' : 'none', borderBottom: scrolled ? '1px solid rgba(108,99,255,0.15)' : 'none', transition: 'all 0.3s' }}>
      <motion.div whileHover={{ scale: 1.05 }} style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: '1.4rem', color: 'var(--accent)', cursor: 'default' }}>AP<span style={{ color: 'var(--accent2)' }}>.</span></motion.div>
      <div style={{ display: 'flex', gap: '2rem' }} className="nav-links">
        {NAV.map(n => (
          <motion.button key={n} onClick={() => scroll(n)} whileHover={{ color: '#6c63ff' }} style={{ background: 'none', border: 'none', color: 'var(--text2)', fontFamily: 'var(--mono)', fontSize: '0.78rem', cursor: 'pointer', letterSpacing: '0.1em', textTransform: 'uppercase', padding: 0 }}>{n}</motion.button>
        ))}
      </div>
    </motion.nav>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 120]);
  const op = useTransform(scrollY, [0, 300], [1, 0]);
  const words = ['Machine Learning Engineer', 'NLP Enthusiast', 'GenAI Builder', 'Data Storyteller'];
  const [idx, setIdx] = useState(0);
  useEffect(() => { const t = setInterval(() => setIdx(i => (i + 1) % words.length), 2500); return () => clearInterval(t); }, []);
  return (
    <section id="about" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', padding: '6rem 2rem 2rem' }}>
      {/* grid bg */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(108,99,255,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(108,99,255,0.05) 1px,transparent 1px)', backgroundSize: '60px 60px', zIndex: 0 }} />
      {/* glow blobs */}
      <div style={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(108,99,255,0.12) 0%, transparent 70%)', top: '10%', left: '-10%', zIndex: 0 }} />
      <div style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,101,132,0.08) 0%, transparent 70%)', bottom: '10%', right: '5%', zIndex: 0 }} />
      <motion.div style={{ y, opacity: op, position: 'relative', zIndex: 1, maxWidth: 800, width: '100%' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} style={{ fontFamily: 'var(--mono)', color: 'var(--accent)', fontSize: '0.85rem', letterSpacing: '0.2em', marginBottom: '1rem' }}>
          {'> hello_world.py'}
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} style={{ fontFamily: 'var(--display)', fontSize: 'clamp(3rem,8vw,5.5rem)', fontWeight: 800, lineHeight: 1.05, marginBottom: '1.5rem' }}>
          Abhishek<br /><span style={{ color: 'var(--accent)' }}>Pisal</span>
        </motion.h1>
        <div style={{ height: '2.5rem', marginBottom: '1.5rem', overflow: 'hidden' }}>
          <AnimatePresence mode="wait">
            <motion.div key={idx} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }} transition={{ duration: 0.4 }} style={{ fontFamily: 'var(--display)', fontSize: 'clamp(1.1rem,3vw,1.6rem)', fontWeight: 600, color: 'var(--accent2)' }}>
              {words[idx]}
            </motion.div>
          </AnimatePresence>
        </div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} style={{ color: 'var(--text2)', lineHeight: 1.8, maxWidth: 520, marginBottom: '2.5rem', fontSize: '0.92rem' }}>
          B.E. Computer Engineering graduate from SPPU with a passion for building AI systems that solve real problems. Skilled in NLP, ML pipelines, and deploying models as web apps.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <motion.a href="mailto:pisalabhishek15@gmail.com" whileHover={{ scale: 1.04, background: 'var(--accent)' }} style={{ padding: '0.75rem 1.75rem', background: 'transparent', border: '1px solid var(--accent)', color: 'var(--accent)', fontFamily: 'var(--mono)', fontSize: '0.8rem', textDecoration: 'none', letterSpacing: '0.1em', cursor: 'pointer', transition: 'all 0.2s' }} data-hover>
            HIRE ME →
          </motion.a>
          <motion.button onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })} whileHover={{ scale: 1.04 }} style={{ padding: '0.75rem 1.75rem', background: 'transparent', border: '1px solid rgba(255,255,255,0.15)', color: 'var(--text2)', fontFamily: 'var(--mono)', fontSize: '0.8rem', letterSpacing: '0.1em', cursor: 'pointer' }} data-hover>
            VIEW WORK
          </motion.button>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} style={{ display: 'flex', gap: '2rem', marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          {[['7.61', 'CGPA'], ['2', 'Internships'], ['2', 'Projects'], ['3', 'Certifications']].map(([v, l]) => (
            <div key={l}>
              <div style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: '1.5rem', color: 'var(--accent)' }}>{v}</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text2)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{l}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

function Section({ id, label, children }) {
  return (
    <section id={id} style={{ padding: '6rem 2rem', maxWidth: 900, margin: '0 auto' }}>
      <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '3.5rem' }}>
        <span style={{ fontFamily: 'var(--mono)', color: 'var(--accent)', fontSize: '0.8rem' }}>{'// '}</span>
        <h2 style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 'clamp(1.6rem,4vw,2.2rem)' }}>{label}</h2>
        <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, rgba(108,99,255,0.4), transparent)' }} />
      </motion.div>
      {children}
    </section>
  );
}

function Experience() {
  return (
    <Section id="experience" label="Experience">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {EXPERIENCE.map((exp, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} whileHover={{ x: 6 }} style={{ background: 'var(--bg2)', border: '1px solid var(--border)', padding: '2rem', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: 3, height: '100%', background: exp.color }} />
            <div style={{ paddingLeft: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <div>
                  <h3 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: '1.15rem', marginBottom: '0.2rem' }}>{exp.role}</h3>
                  <div style={{ color: exp.color, fontFamily: 'var(--mono)', fontSize: '0.82rem' }}>{exp.company}</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.4rem' }}>
                  <span style={{ background: `${exp.color}20`, color: exp.color, fontSize: '0.7rem', padding: '0.2rem 0.7rem', letterSpacing: '0.1em', fontFamily: 'var(--mono)' }}>{exp.tag}</span>
                  <span style={{ color: 'var(--text2)', fontSize: '0.75rem', fontFamily: 'var(--mono)' }}>{exp.period}</span>
                </div>
              </div>
              <ul style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {exp.points.map((p, j) => (
                  <li key={j} style={{ color: 'var(--text2)', fontSize: '0.87rem', lineHeight: 1.7, listStyle: 'none', paddingLeft: '1.2rem', position: 'relative' }}>
                    <span style={{ position: 'absolute', left: 0, color: exp.color }}>▸</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" label="Projects">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {PROJECTS.map((p, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} whileHover={{ y: -6, borderColor: p.color }} style={{ background: 'var(--bg2)', border: `1px solid var(--border)`, padding: '1.75rem', transition: 'all 0.3s', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '-20px', right: '-20px', fontSize: '5rem', opacity: 0.06 }}>{p.icon}</div>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{p.icon}</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'var(--text2)', marginBottom: '0.4rem' }}>{p.period}</div>
            <h3 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.75rem', color: p.color }}>{p.title}</h3>
            <p style={{ color: 'var(--text2)', fontSize: '0.85rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>{p.desc}</p>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
              {p.tags.map(t => <span key={t} style={{ background: 'var(--bg3)', color: 'var(--text2)', fontSize: '0.7rem', padding: '0.25rem 0.6rem', fontFamily: 'var(--mono)' }}>{t}</span>)}
            </div>
            <div style={{ display: 'flex', gap: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
              {p.metrics.map(m => (
                <div key={m.label}>
                  <div style={{ fontFamily: 'var(--display)', fontWeight: 700, color: p.color, fontSize: '1.1rem' }}>{m.val}</div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{m.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" label="Skills">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {Object.entries(SKILLS).map(([cat, items], i) => (
          <motion.div key={cat} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <span style={{ fontFamily: 'var(--mono)', color: 'var(--accent)', fontSize: '0.75rem' }}>{String(i).padStart(2, '0')}.</span>
              <span style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: '0.95rem', color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{cat}</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', paddingLeft: '2.5rem' }}>
              {items.map((sk, j) => (
                <motion.span key={sk} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: j * 0.05 }} whileHover={{ borderColor: 'var(--accent)', color: 'var(--accent)' }} style={{ background: 'var(--bg2)', border: '1px solid rgba(255,255,255,0.08)', color: 'var(--text2)', padding: '0.4rem 0.9rem', fontFamily: 'var(--mono)', fontSize: '0.75rem', cursor: 'default', transition: 'all 0.2s' }}>
                  {sk}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} style={{ marginTop: '2rem', padding: '1.75rem', background: 'var(--bg2)', border: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'var(--display)', fontWeight: 700, marginBottom: '1.25rem', fontSize: '1rem' }}>Certifications</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {CERTS.map((c, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', background: 'var(--bg3)', flexWrap: 'wrap', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text)' }}>{c.name}</span>
                <span style={{ fontFamily: 'var(--mono)', fontSize: '0.72rem', color: 'var(--accent2)' }}>{c.date}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <section id="contact" style={{ padding: '6rem 2rem 8rem', textAlign: 'center', position: 'relative' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(108,99,255,0.06) 0%, transparent 70%)', zIndex: 0 }} />
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ position: 'relative', zIndex: 1, maxWidth: 600, margin: '0 auto' }}>
        <div style={{ fontFamily: 'var(--mono)', color: 'var(--accent)', fontSize: '0.8rem', letterSpacing: '0.2em', marginBottom: '1rem' }}>{'// let\'s_connect()'}</div>
        <h2 style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 'clamp(2rem,5vw,3.5rem)', marginBottom: '1rem' }}>Get In Touch</h2>
        <p style={{ color: 'var(--text2)', lineHeight: 1.8, marginBottom: '2.5rem', fontSize: '0.92rem' }}>
          Looking for ML/AI roles — open to full-time, internship, and freelance opportunities. Let's build something intelligent together.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}>
          <motion.a href="mailto:pisalabhishek15@gmail.com" whileHover={{ scale: 1.04, background: 'var(--accent)', color: 'white' }} style={{ padding: '0.9rem 2rem', border: '1px solid var(--accent)', color: 'var(--accent)', fontFamily: 'var(--mono)', fontSize: '0.8rem', textDecoration: 'none', letterSpacing: '0.1em', transition: 'all 0.2s' }} data-hover>
            pisalabhishek15@gmail.com
          </motion.a>
          <motion.a href="tel:+918446036379" whileHover={{ scale: 1.04, background: 'rgba(255,255,255,0.05)' }} style={{ padding: '0.9rem 2rem', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text2)', fontFamily: 'var(--mono)', fontSize: '0.8rem', textDecoration: 'none', letterSpacing: '0.1em', transition: 'all 0.2s' }} data-hover>
            +91 84460 36379
          </motion.a>
        </div>
        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
          {[['LinkedIn', 'https://www.linkedin.com/in/abhishek-pisal-a3037624b/'], ['GitHub', 'https://github.com/pisalabhishek']].map(([l, h]) => (
            <motion.a key={l} href={h} target="_blank" rel="noreferrer" whileHover={{ color: 'var(--accent)' }} style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', color: 'var(--text2)', textDecoration: 'none', letterSpacing: '0.1em', transition: 'color 0.2s' }} data-hover>
              {l} ↗
            </motion.a>
          ))}
        </div>
      </motion.div>
      <div style={{ position: 'absolute', bottom: '2rem', left: 0, right: 0, textAlign: 'center', fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'rgba(255,255,255,0.15)' }}>
        © 2026 Abhishek Pisal — Built with React
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Cursor />
      <Navbar />
      <Hero />
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <Experience />
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }} />
        <Projects />
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }} />
        <Skills />
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }} />
        <Contact />
      </div>
    </>
  );
}
