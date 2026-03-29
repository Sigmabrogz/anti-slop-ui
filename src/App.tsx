import { motion } from 'framer-motion';
import { GlowCard } from './components/GlowCard';
import { ArrowRight, Box, Zap, Lock } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white/30 selection:text-white">
      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-center pt-6">
        <div className="flex items-center gap-8 rounded-full border border-white/10 bg-black/50 px-6 py-2 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded-sm bg-white" />
            <span className="text-sm font-semibold tracking-tight">LinearClone</span>
          </div>
          <div className="hidden items-center gap-6 text-sm text-white/60 md:flex">
            <a href="#" className="hover:text-white transition-colors">Features</a>
            <a href="#" className="hover:text-white transition-colors">Method</a>
            <a href="#" className="hover:text-white transition-colors">Customers</a>
            <a href="#" className="hover:text-white transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <a href="#" className="text-white/60 hover:text-white transition-colors hidden md:block">Log in</a>
            <button className="rounded-full bg-white px-3 py-1.5 text-black font-medium tracking-tight hover:bg-white/90 transition-colors">
              Sign up
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative pt-48 pb-32 flex flex-col items-center justify-center px-6 overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 w-[1000px] h-[500px] rounded-full bg-purple-500/20 blur-[120px] -translate-y-1/2 pointer-events-none" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center max-w-4xl mx-auto z-10"
        >
          {/* Glowing Pill Badge */}
          <div className="mb-8 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-sm text-white/80 backdrop-blur-sm transition-colors hover:bg-white/[0.05] cursor-pointer">
            <span className="flex h-2 w-2 rounded-full bg-purple-500 animate-pulse" />
            Introducing LinearClone <ArrowRight className="h-3 w-3" />
          </div>

          <h1 className="text-6xl md:text-8xl font-medium tracking-tighter mb-8 leading-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60">
            Linear is a better way <br className="hidden md:block" />
            to build products
          </h1>
          
          <p className="text-xl md:text-2xl text-white/50 tracking-tight max-w-2xl mb-12">
            Meet the new standard for modern software development.
            Streamline issues, sprints, and product roadmaps.
          </p>

          <button className="group flex h-12 items-center justify-center gap-2 rounded-full bg-white px-8 text-sm font-medium text-black transition-all hover:bg-white/90">
            Get started
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </motion.div>
      </main>

      {/* Bento Grid Features */}
      <section className="mx-auto max-w-6xl px-6 pb-48">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlowCard className="md:col-span-2 aspect-[2/1] flex flex-col justify-end">
            <div className="mb-4 text-purple-400">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="text-2xl font-medium tracking-tight mb-2 text-white">Built for speed</h3>
            <p className="text-white/50 tracking-tight max-w-md">
              Synchronized in real-time across all users. No spinners or waiting.
            </p>
          </GlowCard>
          
          <GlowCard className="aspect-square flex flex-col justify-end">
            <div className="mb-4 text-blue-400">
              <Box className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-medium tracking-tight mb-2 text-white">Keyboard first</h3>
            <p className="text-white/50 tracking-tight">
              Optimized for efficiency with extensive keyboard shortcuts.
            </p>
          </GlowCard>
          
          <GlowCard className="md:col-span-3 aspect-[3/1] flex flex-col justify-end">
            <div className="mb-4 text-green-400">
              <Lock className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-medium tracking-tight mb-2 text-white">Secure by design</h3>
            <p className="text-white/50 tracking-tight">
              Enterprise-grade security built into the core.
            </p>
          </GlowCard>
        </div>
      </section>
    </div>
  );
}

export default App;
