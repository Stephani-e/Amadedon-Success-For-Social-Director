"use client";
import Head from 'next/head';
import { motion } from 'framer-motion';

// Fixed TypeScript variants by adding `as const`
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" as const }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function AmadedonManifesto() {
  return (
      <div className="min-h-screen bg-[#fafafa] text-gray-900 font-sans overflow-x-hidden">
        <Head>
          <title>Amadedon Success | For Social Director</title>
        </Head>

        {/* Hero Section */}
        <section className="relative min-h-[95vh] flex flex-col items-center justify-center p-6 bg-gradient-to-br from-red-950 via-red-900 to-black text-white text-center overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600 rounded-full blur-[120px] opacity-20 pointer-events-none"></div>

          <motion.div
              initial={{ scale: 0.8, opacity: 0, rotate: -2 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 1, ease: "easeOut" as const }}
              className="relative z-10 w-64 h-80 md:w-80 md:h-96 mb-8 rounded-2xl overflow-hidden border border-white/20 shadow-[0_0_50px_rgba(220,38,38,0.4)] bg-white flex items-center justify-center"
          >
            <img src="/success.png" alt="Amadedon Success Campaign Poster" className="object-cover w-full h-full" />
          </motion.div>

          <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="relative z-10 text-5xl md:text-7xl font-black tracking-tighter mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 uppercase"
          >
            Amadedon Success
          </motion.h1>

          <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="relative z-10 text-2xl md:text-4xl font-light mb-6 tracking-widest text-red-200"
          >
            FOR SOCIAL DIRECTOR
          </motion.h2>

          <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="relative z-10 inline-block px-8 py-3 bg-white text-red-900 font-bold tracking-widest uppercase rounded-full shadow-[0_10px_30px_rgba(255,255,255,0.1)]"
          >
            Your Voice • Her Action
          </motion.div>
        </section>

        {/* Intro / Philosophy */}
        <motion.section
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
            className="max-w-4xl mx-auto py-20 px-6 text-center"
        >
          <h3 className="text-3xl font-black text-red-700 mb-6 uppercase tracking-wider">The Social Blueprint Agenda</h3>
          <p className="text-xl md:text-2xl leading-relaxed text-gray-600 font-light">
            Leadership in student governance is not defined by visibility alone, but by <span className="font-bold text-gray-900">impact, structure, and inclusivity</span>. I am presenting a structured framework for rebuilding and reimagining social life into something sustainable for every student type.
          </p>
        </motion.section>

        {/* Section 1: The Blueprint */}
        <section className="max-w-7xl mx-auto py-12 px-6">
          <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
              className="flex flex-col md:flex-row items-center gap-16 bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100"
          >
            <div className="md:w-1/2 rounded-2xl overflow-hidden">
              <motion.img
                  whileHover={{ scale: 1.05 }} transition={{ duration: 0.5 }}
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1000&auto=format&fit=crop" alt="Students collaborating" className="w-full h-auto object-cover"
              />
            </div>
            <div className="md:w-1/2">
              <h3 className="text-4xl md:text-5xl font-black mb-8 text-transparent bg-clip-text bg-gradient-to-r from-red-700 to-red-500">Building the Blueprint</h3>
              <ul className="space-y-6 text-lg text-gray-700">
                <motion.li variants={fadeUp} className="flex items-start">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-red-100 text-red-700 flex items-center justify-center font-bold mr-4">B</span>
                  <span>Building sustainable and structured social systems</span>
                </motion.li>
                <motion.li variants={fadeUp} className="flex items-start">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-red-100 text-red-700 flex items-center justify-center font-bold mr-4">L</span>
                  <span>Lively campus engagement reflecting student energy</span>
                </motion.li>
                <motion.li variants={fadeUp} className="flex items-start">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-red-100 text-red-700 flex items-center justify-center font-bold mr-4">U</span>
                  <span>Unforgettable experiences leaving lasting impact</span>
                </motion.li>
                <motion.li variants={fadeUp} className="flex items-start">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-red-100 text-red-700 flex items-center justify-center font-bold mr-4">E</span>
                  <span>Experiences that are inclusive and student-centered</span>
                </motion.li>
              </ul>
            </div>
          </motion.div>
        </section>

        {/* Section 2: Strategic Projects (Restored & Condensed) */}
        <section className="bg-white py-20 px-6 border-t border-gray-100">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <motion.h3 variants={fadeUp} className="text-4xl md:text-5xl font-black mb-4 text-gray-900">Strategic Projects</motion.h3>
              <motion.p variants={fadeUp} className="text-xl text-gray-500">Experiences and memories students will always remember.</motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div variants={fadeUp} className="p-8 bg-gray-50 rounded-2xl border border-gray-100">
                <h4 className="text-2xl font-bold mb-2 text-red-700">The LOL Show & Culture</h4>
                <p className="text-gray-600">A flagship inter-association entertainment experience, paired with a platform to celebrate diversity, identity, and heritage.</p>
              </motion.div>
              <motion.div variants={fadeUp} className="p-8 bg-gray-50 rounded-2xl border border-gray-100">
                <h4 className="text-2xl font-bold mb-2 text-red-700">Digital Connection</h4>
                <p className="text-gray-600">The <em>Clinic After Hours Podcast</em> and <em>Tea on Call Newsletter</em> to highlight student realities and keep the community informed.</p>
              </motion.div>
              <motion.div variants={fadeUp} className="p-8 bg-gray-50 rounded-2xl border border-gray-100">
                <h4 className="text-2xl font-bold mb-2 text-red-700">Mental Health & Welfare</h4>
                <p className="text-gray-600">A structured initiative focusing on emotional support, peer systems, and reducing the stigma around mental wellbeing.</p>
              </motion.div>
              <motion.div variants={fadeUp} className="p-8 bg-gray-50 rounded-2xl border border-gray-100">
                <h4 className="text-2xl font-bold mb-2 text-red-700">Mentorship & Outreach</h4>
                <p className="text-gray-600">Connecting juniors with seniors and professionals, alongside the "Beyond the Ward" social impact health initiative.</p>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Section 3: Partnerships (Restored & Condensed) */}
        <section className="bg-gray-50 py-20 px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="max-w-6xl mx-auto text-center">
            <motion.h3 variants={fadeUp} className="text-4xl md:text-5xl font-black mb-4 text-gray-900">Stronger Together</motion.h3>
            <motion.p variants={fadeUp} className="text-xl text-gray-500 mb-12">Holistic student life through intentional collaboration.</motion.p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <motion.div variants={fadeUp} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="text-3xl mb-4">🤝</div>
                <h4 className="font-bold text-lg mb-2 text-gray-900">Welfare</h4>
                <p className="text-sm text-gray-500">Psychological & emotional support systems.</p>
              </motion.div>
              <motion.div variants={fadeUp} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="text-3xl mb-4">⚽</div>
                <h4 className="font-bold text-lg mb-2 text-gray-900">Sports</h4>
                <p className="text-sm text-gray-500">Fitness, recreation, and mental wellness.</p>
              </motion.div>
              <motion.div variants={fadeUp} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="text-3xl mb-4">🌱</div>
                <h4 className="font-bold text-lg mb-2 text-gray-900">Green & Drug-Free</h4>
                <p className="text-sm text-gray-500">Promoting a safe and healthy environment.</p>
              </motion.div>
              <motion.div variants={fadeUp} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="text-3xl mb-4">📈</div>
                <h4 className="font-bold text-lg mb-2 text-gray-900">Financial</h4>
                <p className="text-sm text-gray-500">Financial literacy and student empowerment.</p>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Section 4: Social Energies (Interactive Cards) */}
        <section className="bg-gray-900 text-white py-24 px-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-900 rounded-full blur-[150px] opacity-30 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-900 rounded-full blur-[150px] opacity-30 pointer-events-none"></div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="max-w-6xl mx-auto relative z-10">
            <div className="text-center mb-16">
              <motion.h3 variants={fadeUp} className="text-4xl md:text-5xl font-black mb-4">Balancing Social Energies</motion.h3>
              <motion.p variants={fadeUp} className="text-xl text-gray-400">A social system where every student feels seen, valued, and included.</motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div variants={fadeUp} whileHover={{ y: -10 }} className="p-8 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 hover:border-red-500/50 transition-colors">
                <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center mb-6 text-xl">🔥</div>
                <h4 className="text-2xl font-bold mb-3 text-white">The Extroverts</h4>
                <p className="text-gray-400">Concerts, large-scale entertainment, games, and talent showcases for those who thrive in energetic environments.</p>
              </motion.div>

              <motion.div variants={fadeUp} whileHover={{ y: -10 }} className="p-8 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 hover:border-blue-500/50 transition-colors">
                <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-6 text-xl">🌿</div>
                <h4 className="text-2xl font-bold mb-3 text-white">The Introverts</h4>
                <p className="text-gray-400">Podcasts, mentorship programs, wellness activities, and intellectual spaces for calm, meaningful interaction.</p>
              </motion.div>

              <motion.div variants={fadeUp} whileHover={{ y: -10 }} className="p-8 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 hover:border-purple-500/50 transition-colors">
                <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mb-6 text-xl">⚡</div>
                <h4 className="text-2xl font-bold mb-3 text-white">The Ambiverts</h4>
                <p className="text-gray-400">Balanced academic-social events and networking programs combining both energy and comfort.</p>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Footer / CTA */}
        <footer className="bg-red-700 py-16 text-center text-white relative overflow-hidden">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">VOTE AMADEDON SUCCESS</h2>
            <p className="text-2xl font-light mb-10 text-red-200">For Social Director | The Social Blueprint</p>
            <div className="flex flex-wrap justify-center gap-4 text-sm font-bold tracking-wider opacity-80 max-w-2xl mx-auto px-4">
              <span>CONSISTENCY</span> • <span>SERVICE</span> • <span>EXECUTION</span> • <span>COLLABORATION</span> • <span>STRUCTURE</span> • <span>INCLUSION</span>
            </div>
          </motion.div>
        </footer>
      </div>
  );
}