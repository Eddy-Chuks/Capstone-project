import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, FlaskConical, Globe, Check, Star, GraduationCap, ChevronLeft, ChevronRight } from 'lucide-react';
import { CURRICULUM } from '../data/curriculum'; // IMPORT SOURCE OF TRUTH
import { academicsPageVideo as academicsVideo, campusGalleryPhoto } from '../data/media';
import { startVideoPlayback } from '../utils/videoPlayback';
import img1 from '../assets/pexels-cottonbro-5158945.jpg';
import img2 from '../assets/pexels-cottonbro-7395467.jpg';
import img3 from '../assets/pexels-franco-monsalvo-252430633-38455235.jpg';
import img5 from '../assets/pexels-gera-cejas-3616330-37758623.jpg';
import img6 from '../assets/pexels-mikhail-nilov-9242810.jpg';

const academicSlogans = [
  'Learning • Leadership • Community',
  'Think Boldly. Lead with Purpose.',
  'Curiosity Today. Progress Tomorrow.',
  'Knowledge with Character.',
  'Discover. Create. Achieve.',
  'Growing Minds. Shaping Futures.',
  'Excellence Starts with You.',
];

const Academics = () => {
  const [activePillar, setActivePillar] = useState(0);
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHeroIndex((index) => (index + 1) % academicSlogans.length);
    }, 5000);
    return () => clearTimeout(timer);
  }, [heroIndex]);

  const academicImages = [{ src: img1 }, { src: img2 }, { src: img3 }, { src: campusGalleryPhoto }, { src: img5 }, { src: img6 }];

  const pillars = [
    { title: 'Academic Excellence', icon: BookOpen, desc: 'Rigorous British and Nigerian curriculum delivered by certified educators. We maintain a 1:15 teacher-student ratio.', points: ['WAEC, NECO, IGCSE, SAT Preparation', 'Weekly Assessments & CBT Practice', 'After-School Remedial Classes'] },
    { title: 'STEM & Innovation', icon: FlaskConical, desc: 'From Primary 4, students learn coding, robotics, and engineering design thinking.', points: ['Robotics Club & Competitions', 'Computer Science from Age 9', 'Annual Science & Tech Fair'] },
    { title: 'Global Readiness', icon: Globe, desc: 'We prepare students for universities in Nigeria, UK, USA, and Canada through IELTS, TOEFL, and SAT coaching.', points: ['University Counseling from SSS 1', 'Alumni in MIT, Oxford, UNILAG', 'International Exchange Programs'] },
  ];

  // CONVERT CURRICULUM OBJECT TO ARRAY FOR DISPLAY
  const curriculum = Object.entries(CURRICULUM).map(([level, subjects]) => ({
    level,
    subjects: subjects.join(', ')
  }));

  const results = [
    { year: '2025', waec: '99%', jamb: 'Avg 280', note: '3 Students to UK & Canada' },
    { year: '2024', waec: '98%', jamb: 'Avg 275', note: '2 Students to MIT & Oxford' },
    { year: '2023', waec: '97%', jamb: 'Avg 270', note: '5 Students to UNILAG & OAU' },
  ];

  const nextHero = () => setHeroIndex((index) => (index + 1) % academicSlogans.length);
  const prevHero = () => setHeroIndex((index) => (index - 1 + academicSlogans.length) % academicSlogans.length);

  return (
    <div className="bg-slate-950 text-white min-h-screen">

      {/* 1. HERO VIDEO */}
      <section className="academics-hero relative isolate min-h-screen flex items-center justify-center overflow-hidden px-6 py-32 text-center">
        <video
          src={academicsVideo}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onCanPlay={startVideoPlayback}
          aria-hidden="true"
          className="absolute inset-0 z-0 w-full h-full object-cover"
        />
        <div aria-hidden="true" className="academics-hero-overlay absolute inset-0 z-0 bg-gradient-to-b from-black/70 via-black/65 to-black/80" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 text-emerald-400 font-serif tracking-[0.2em] uppercase text-xs font-semibold bg-emerald-500/10 px-4 py-1.5 rounded-full border-emerald-500/20 mb-4">Academic Excellence</span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">World-Class Academics</motion.h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-base sm:text-lg mb-8">Preparing leaders for WAEC, JAMB, and global universities through STEM, character, and discipline.</p>

          <div className="academics-slogan-card max-w-3xl mx-auto rounded-2xl border border-white/20 bg-black/35 px-6 py-8 sm:px-10 sm:py-10 shadow-2xl">
            <p className="font-serif text-2xl sm:text-3xl font-bold tracking-wider text-white">EDDY'S COLLEGE</p>
            <div className="min-h-16 flex items-center justify-center" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={heroIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="font-serif text-base sm:text-xl tracking-[0.12em] uppercase text-amber-300"
                >
                  {academicSlogans[heroIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
            <div className="flex items-center justify-center gap-6 mt-4">
              <button onClick={prevHero} aria-label="Previous slogan" className="p-3 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors">
                <ChevronLeft className="w-6 h-6" />
              </button>
              <span className="text-sm text-white/80">{String(heroIndex + 1).padStart(2, '0')} / {String(academicSlogans.length).padStart(2, '0')}</span>
              <button onClick={nextHero} aria-label="Next slogan" className="p-3 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors">
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PILLARS */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="font-serif text-3xl font-bold text-center text-white mb-12">The Academic Advantage at EDDY'S COLLEGE</h2>
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {pillars.map((pillar, i) => (<button key={i} onClick={() => setActivePillar(i)} className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${activePillar === i ? 'bg-emerald-500 text-slate-950' : 'bg-blue-900/40 text-slate-200 hover:bg-blue-900/60'}`}><pillar.icon className="w-5 h-5" /> {pillar.title}</button>))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={activePillar} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }} className="bg-blue-950/60 border-blue-900/60 p-10 rounded-2xl">
            <h3 className="font-serif text-2xl font-bold text-white mb-3">{pillars[activePillar].title}</h3>
            <p className="text-slate-300 mb-6">{pillars[activePillar].desc}</p>
            <ul className="space-y-3">{pillars[activePillar].points.map((point, i) => (<li key={i} className="flex items-start gap-3"><Check className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" /><span className="text-slate-200">{point}</span></li>))}</ul>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 3. CURRICULUM - NOW DYNAMIC FROM curriculum.js */}
      <section className="py-20 px-6 bg-slate-900/40 border-y border-blue-900/30">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-center text-white mb-12">Our Curriculum Structure</h2>
          <div className="bg-blue-950/60 border-blue-900/60 rounded-2xl overflow-hidden">
            {curriculum.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="p-6 border-b border-blue-900/40 last:border-0">
                <h4 className="font-bold text-emerald-400 text-lg mb-2">{item.level}</h4>
                <p className="text-slate-300 text-sm">{item.subjects}</p>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-xs text-slate-500 mt-4">*Note: Primary 4 no longer offers Coding. Subjects above are the official subjects offered at EDDY'S COLLEGE.</p>
        </div>
      </section>

      {/* 4. GALLERY */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="font-serif text-3xl font-bold text-center text-white mb-12">Learning in Action</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">{academicImages.map((img, i) => (<motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="relative overflow-hidden rounded-xl"><img src={img.src} alt="Gallery" className="w-full h-72 object-cover hover:scale-110 transition duration-500" /></motion.div>))}</div>
      </section>

      {/* 5. RESULTS */}
      <section className="py-20 px-6 bg-slate-900/40 border-t border-blue-900/30">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="font-serif text-3xl font-bold text-white mb-4">Proven Track Record</h2>
          <p className="text-slate-400 mb-10">Results that speak for themselves</p>
          <div className="grid md:grid-cols-3 gap-8">{results.map((res, i) => (<motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-blue-950/60 border border-blue-900/60 p-8 rounded-2xl"><div className="text-5xl font-bold text-emerald-400 font-serif mb-2">{res.waec}</div><p className="text-slate-300 font-semibold mb-1">WAEC Pass Rate {res.year}</p><p className="text-slate-400 text-sm mb-3">JAMB Avg: {res.jamb}</p><div className="flex items-center justify-center gap-1 text-yellow-400"><Star className="w-4 h-4 fill-yellow-400" /> <span className="text-slate-300 text-sm">{res.note}</span></div></motion.div>))}</div>
        </div>
      </section>

      {/* 6. CTA */}
      <section className="py-20 px-6 text-center max-w-4xl mx-auto">
        <GraduationCap className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
        <h2 className="font-serif text-3xl font-bold text-white mb-4">Ready to Join EDDY'S COLLEGE?</h2>
        <p className="text-slate-300 mb-8 max-w-xl mx-auto text-sm sm:text-base">Admissions for 2026/2027 session is now open. Limited spaces available.</p>
        <a href="/admissions" className="inline-block bg-emerald-500 text-slate-950 px-8 py-3.5 rounded-lg font-bold hover:bg-emerald-400 transition">Apply Now</a>
      </section>
    </div>
  );
};
export default Academics;