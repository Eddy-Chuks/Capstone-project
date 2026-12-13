import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  BookOpen,
  FlaskConical,
  HeartPulse,
  Monitor,
  Palette,
  Trophy,
  X,
  Send,
} from "lucide-react";
import { aboutPageVideo as aboutVideo } from "../data/media";
import { startVideoPlayback } from "../utils/videoPlayback";

const About = () => {
  const [showVisitModal, setShowVisitModal] = useState(false);

  const fadeInUp = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  const facilities = [
    {
      icon: Monitor,
      title: "Modern Classrooms",
      description:
        "Flexible, well-equipped classrooms give teachers room to explain ideas, lead discussion, and support different learning styles.",
      benefit:
        "Students stay engaged, collaborate confidently, and get the focused guidance they need.",
    },
    {
      icon: FlaskConical,
      title: "Science, STEM & Robotics Labs",
      description:
        "Purpose-built labs let students investigate scientific ideas, build projects, and practise using technology safely.",
      benefit:
        "Hands-on learning strengthens curiosity, problem-solving, and readiness for future study and work.",
    },
    {
      icon: BookOpen,
      title: "Library & Quiet Study Spaces",
      description:
        "A welcoming library with print and digital resources gives students room to read, research, and study independently.",
      benefit:
        "Students build literacy, research skills, concentration, and a lasting love of learning.",
    },
    {
      icon: Trophy,
      title: "Sports & Recreation Areas",
      description:
        "Safe courts, fields, and recreation spaces make room for regular movement, team games, and healthy competition.",
      benefit:
        "Physical activity supports wellbeing while teamwork develops confidence, discipline, and respect.",
    },
    {
      icon: Palette,
      title: "Arts & Creative Studios",
      description:
        "Dedicated spaces for music, visual arts, drama, and making help students explore ideas in different ways.",
      benefit:
        "Creative practice grows self-expression, imagination, communication, and confidence.",
    },
    {
      icon: HeartPulse,
      title: "Health, Safety & Student Support",
      description:
        "Well-managed health and pastoral support spaces help students access care, guidance, and a trusted adult when needed.",
      benefit:
        "When students feel safe and supported, they are better placed to participate, learn, and thrive.",
    },
  ];

  return (
    <main className="about-page bg-blue-950 text-slate-100 min-h-screen overflow-hidden">
      {/* 1. HERO BANNER - FIXED: Text is now charcoal black, overlay is light so black text is visible */}
      <section className="about-hero relative isolate w-full min-h-[92vh] flex items-end justify-start overflow-hidden pt-24">
        <video
          autoPlay
          loop
          muted
          playsInline
          onCanPlay={startVideoPlayback}
          className="absolute inset-0 z-0 w-full h-full object-cover"
        >
          <source src={aboutVideo} type="video/mp4" />
        </video>
        <div className="about-hero-overlay absolute inset-0 bg-gradient-to-r from-white/85 via-white/60 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-12 pb-16 pt-10 text-left">
          <motion.span
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-emerald-700 font-serif tracking-[0.3em] uppercase text-xs sm:text-sm font-bold block mb-4"
          >
            Established 2015
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-wide text-[#1A1A1A] leading-tight"
          >
            About <span className="text-emerald-700">EDDY'S COLLEGE</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-4 text-base sm:text-lg text-[#2B2B2B] font-normal max-w-2xl leading-relaxed"
          >
            Raising well-rounded children for global impact through academic
            distinction, character, and leadership. We nurture curiosity,
            confidence, and a lifelong love of learning in every student.
            Through supportive teaching and meaningful experiences, we prepare
            young people to contribute positively to their communities and
            thrive anywhere in the world. Learning combines strong academic
            foundations with curiosity, collaboration, and opportunities to
            explore personal strengths. We encourage students to ask thoughtful
            questions, take initiative, and connect new ideas to the world
            around them. In partnership with families, we aim to help every
            learner grow in knowledge, confidence, empathy, and a lasting sense
            of purpose.
          </motion.p>
        </div>
      </section>

      {/* 2. OUR FOUNDING STORY & VISION */}
      <section className="pt-12 pb-10 px-6 sm:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="lg:col-span-6 space-y-6"
          >
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white leading-tight">
              A History of Character and Intellectual Rigor
            </h2>
            <div className="w-16 h-1 bg-emerald-400" />
            <p className="text-slate-300 leading-relaxed text-base sm:text-lg font-light">
              Founded in 2015, EDDY'S COLLEGE was established with a singular
              focus: to create an environment where academic ambition and moral
              integrity grow side by side.
            </p>
            <p className="text-slate-300 leading-relaxed text-base sm:text-lg font-light">
              Over the past decade, we have expanded into a thriving
              co-educational institution empowering students to become
              empathetic global leaders.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 h-96 rounded-lg overflow-hidden border-blue-900/60 shadow-2xl relative group"
          >
            <img
              src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=1200&auto=format&fit=crop"
              alt="EDDY'S COLLEGE Library"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 via-transparent to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* 3. MISSION, VISION & CORE VALUES */}
      <section className="py-12 bg-blue-900/20 border-y border-blue-900/50 px-6 sm:px-12">
        <div className="max-w-7xl mx-auto space-y-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-emerald-400 font-serif text-xs tracking-[0.3em] uppercase font-semibold">
              Guiding Pillars
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mt-2">
              Mission, Vision & Principles
            </h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                title: "Our Mission",
                desc: "To cultivate dynamic thinkers and compassionate leaders by pairing a rigorous STEM-infused curriculum with moral grounding.",
                badge: "Purpose",
              },
              {
                title: "Our Vision",
                desc: "To set the benchmark for co-educational prep schools globally, producing graduates equipped to solve high-stakes challenges.",
                badge: "Aspiration",
              },
              {
                title: "Core Values",
                desc: "Integrity in action, continuous intellectual curiosity, global responsibility, and unwavering mutual respect.",
                badge: "Foundation",
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                whileHover={{ y: -6 }}
                className="bg-blue-950/80 border-blue-900/60 p-8 rounded-lg hover:border-emerald-500/40 transition-all duration-300 shadow-xl"
              >
                <span className="inline-block bg-emerald-500/10 text-emerald-400 border-emerald-500/30 text-[10px] font-serif tracking-widest px-3 py-1 rounded-md uppercase mb-4">
                  {item.badge}
                </span>
                <h3 className="font-serif text-2xl font-bold text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed font-light">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. ACCREDITATION & AWARDS */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h3
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="font-serif text-2xl sm:text-3xl text-white mb-10"
          >
            Recognized & Accredited
          </motion.h3>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-90"
          >
            {["WAEC", "NECO", "Cambridge", "Ministry of Education"].map(
              (name) => (
                <motion.div
                  key={name}
                  variants={fadeInUp}
                  className="p-4 bg-blue-900/30 rounded-lg border-blue-900/60 hover:border-emerald-500/30 transition"
                >
                  <p className="text-emerald-400 font-serif font-bold text-lg">
                    {name}
                  </p>
                </motion.div>
              ),
            )}
          </motion.div>
        </div>
      </section>

      {/* 5. SCHOOL LEADERSHIP */}
      <section className="py-16 px-6 sm:px-12 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-emerald-400 font-serif text-xs tracking-[0.3em] uppercase font-semibold">
            Institutional Leadership
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mt-2">
            Meet Our Leadership
          </h2>
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {[
            {
              name: "Dr. Eleanor Vance",
              role: "Head of School",
              bio: "Former Ivy League researcher with 20+ years of leadership in secondary education.",
              img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop",
            },
            {
              name: "Marcus Sterling",
              role: "Dean of Academics",
              bio: "Pioneered our integrated STEM & Humanities framework, focusing on critical inquiry.",
              img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600&auto=format&fit=crop",
            },
            {
              name: "Dr. Sarah Jenkins",
              role: "Director of Student Welfare",
              bio: "Dedicated to fostering an inclusive co-educational culture built around mentorship.",
              img: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?q=80&w=600&auto=format&fit=crop",
            },
          ].map((leader, idx) => (
            <motion.div
              key={idx}
              variants={fadeInUp}
              whileHover={{ y: -6 }}
              className="bg-blue-900/20 border-blue-900/60 rounded-lg overflow-hidden group"
            >
              <div className="h-80 overflow-hidden relative border-b border-blue-900/60">
                <img
                  src={leader.img}
                  alt={leader.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 space-y-2">
                <h3 className="font-serif text-xl font-bold text-white">
                  {leader.name}
                </h3>
                <p className="text-emerald-400 text-xs font-serif tracking-widest uppercase font-semibold">
                  {leader.role}
                </p>
                <p className="text-slate-300 text-sm font-light pt-2 leading-relaxed">
                  {leader.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 6. CAMPUS FACILITIES GALLERY */}
      <section className="py-16 bg-blue-900/20 border-y border-blue-900/50 px-6 sm:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <span className="text-emerald-400 font-serif text-xs tracking-[0.3em] uppercase font-semibold">
              Our Learning Environment
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mt-2">
              Discover How Our Spaces Support Student Development
            </h2>
            <p className="text-slate-500 max-w-3xl mx-auto mt-4 leading-relaxed">
              A world-class school should offer more than classrooms.
              Well-designed learning, creative, recreation, and wellbeing spaces
              help students discover strengths, practise new skills, and feel
              ready to succeed.
            </p>
            <div className="max-w-3xl mx-auto mt-6 rounded-xl border border-amber-500/30 bg-amber-50/70 px-6 py-5 text-left">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-amber-500">
                Spotlighted initiative
              </p>
              <p className="font-serif text-lg font-bold text-white mt-2">
                Learning beyond the classroom
              </p>
              <p className="text-slate-500 text-sm leading-relaxed mt-2">
                STEM projects, creative arts, and team sports help students turn
                ideas into practical skills and grow confidence through
                collaboration.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
          >
            {facilities.map(({ icon: Icon, title, description, benefit }) => (
              <motion.article
                key={title}
                variants={fadeInUp}
                className="facility-card rounded-xl border border-blue-900/60 bg-blue-950/80 p-6 sm:p-7"
              >
                <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center mb-5">
                  <Icon
                    aria-hidden="true"
                    className="w-6 h-6 text-emerald-400"
                  />
                </div>
                <h3 className="font-serif text-xl font-bold text-white mb-3">
                  {title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {description}
                </p>
                <div className="mt-5 pt-4 border-t border-blue-900/50">
                  <p className="text-xs font-semibold tracking-widest uppercase text-emerald-400 mb-2">
                    Student benefit
                  </p>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {benefit}
                  </p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 7. CALL TO ACTION */}
      <section className="about-cta py-20 px-6 sm:px-12 bg-gradient-to-b from-blue-950 via-blue-900/40 to-blue-950 border-t border-blue-900/60 text-center relative overflow-hidden">
        <div className="about-cta-decoration absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.08)_0,transparent_70%)] pointer-events-none" />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="max-w-4xl mx-auto space-y-8 relative z-10"
        >
          <span className="text-emerald-400 font-serif text-xs tracking-[0.4em] uppercase font-bold">
            Become Part of Our Tradition
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white tracking-wide">
            JOIN EDDY'S COLLEGE COMMUNITY
          </h2>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto font-light">
            Whether you are a prospective student, parent, or educator, we
            invite you to experience our campus firsthand.
          </p>
          <div className="pt-6 flex flex-col sm:flex-row gap-5 justify-center">
            <Link
              to="/admissions"
              className="inline-block bg-emerald-500 hover:bg-emerald-400 text-blue-950 font-bold px-9 py-4 rounded-lg text-sm tracking-widest uppercase transition"
            >
              Apply for Admission
            </Link>
            <button
              onClick={() => setShowVisitModal(true)}
              className="inline-block bg-blue-900/60 hover:bg-blue-800/80 text-white border border-slate-600 px-8 py-4 rounded-lg text-sm tracking-widest uppercase transition"
            >
              Schedule A Visit
            </button>
          </div>
        </motion.div>
      </section>

      {showVisitModal && (
        <VisitModal onClose={() => setShowVisitModal(false)} />
      )}
    </main>
  );
};

// VISIT MODAL COMPONENT
const VisitModal = ({ onClose }) => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    class: "",
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Visit Request:", form);
    alert("Visit scheduled! We will call you.");
    onClose();
  };

  return (
    <div className="visit-modal fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-slate-900 p-8 rounded-xl max-w-lg w-full border-slate-800"
      >
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-serif font-bold text-white">
            Schedule a Campus Visit
          </h3>
          <button onClick={onClose}>
            <X className="text-white hover:text-emerald-400" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            required
            placeholder="Parent Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full bg-slate-800 border border-slate-700 p-3 rounded-lg text-white"
          />
          <input
            required
            type="tel"
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full bg-slate-800 border border-slate-700 p-3 rounded-lg text-white"
          />
          <input
            required
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="w-full bg-slate-800 border-slate-700 p-3 rounded-lg text-white"
          />
          <select
            value={form.class}
            onChange={(e) => setForm({ ...form, class: e.target.value })}
            className="w-full bg-slate-800 border-slate-700 p-3 rounded-lg text-white"
          >
            <option value="">Class Interested In</option>
            <option>Nursery</option>
            <option>Primary</option>
            <option>JSS</option>
            <option>SSS</option>
          </select>
          <button
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3 rounded-lg flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />
            Submit Request
          </button>
        </form>
      </motion.div>
    </div>
  );
};
export default About;
