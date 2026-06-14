"use client";
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="min-h-screen px-4 py-12 max-w-7xl mx-auto space-y-16">
      
      {/* Hero Banner Section */}
      <section className="relative w-full h-[60vh] rounded-3xl overflow-hidden border border-[#BC13FE]/20 flex items-end p-8 md:p-12 shadow-neon-purple/10">
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-10" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1200')] bg-cover bg-center opacity-25 mix-blend-luminosity" />
        
        <div className="relative z-20 space-y-4 max-w-2xl">
          <span className="text-[#00E5FF] font-mono tracking-widest text-xs uppercase block">// PROTOCOL // NEURAL PREMIERE</span>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
            CYBERPUNK <span className="text-[#00E5FF] drop-shadow-[0_0_10px_#00E5FF]">EDITION</span>
          </h1>
          <p className="text-sm text-akai-gray font-light max-w-md">
            Stream the classified timeline directly through the dark web grid. High fidelity buffer sync active.
          </p>
          <div className="pt-2">
            <button className="px-8 py-3 bg-[#BC13FE] text-white text-xs font-mono uppercase tracking-wider rounded-lg shadow-neon-purple hover:bg-transparent hover:border hover:border-[#BC13FE] transition-all duration-300">
              CONNECT SYNC
            </button>
          </div>
        </div>
      </section>

      {/* Bento Grid Section */}
      <section className="space-y-6">
        <h2 className="text-sm font-mono text-[#BC13FE] tracking-widest">// DETECTED STREAMS</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <motion.div whileHover={{ y: -5, borderColor: '#BC13FE' }} className="md:col-span-2 h-[280px] bg-[#101010]/60 backdrop-blur-xl rounded-2xl border border-white/5 p-6 flex flex-col justify-end relative overflow-hidden group transition-colors">
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent z-10" />
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800')] bg-cover bg-center opacity-15" />
            <div className="relative z-20">
              <span className="text-xs font-mono text-[#BC13FE]">S1 // EPISODE 24</span>
              <h3 className="text-xl font-bold uppercase text-white">Void Resonance</h3>
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -5, borderColor: '#00E5FF' }} className="h-[280px] bg-[#101010]/60 backdrop-blur-xl rounded-2xl border border-white/5 p-6 flex flex-col justify-end relative overflow-hidden group transition-colors">
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent z-10" />
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600')] bg-cover bg-center opacity-15" />
            <div className="relative z-20">
              <span className="text-xs font-mono text-[#00E5FF]">GLOBAL RANK ★ 9.9</span>
              <h3 className="text-xl font-bold uppercase text-white">Grid Phantom</h3>
            </div>
          </motion.div>

        </div>
      </section>
    </div>
  );
}