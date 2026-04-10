import { motion } from 'framer-motion';
import { heroConfig } from '../config';

export function HeroSection() {
  if (!heroConfig.heroImage) {
    return null;
  }

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#0D2818]">
      {/* Simple Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D2818] via-[#0a1f12] to-[#05140A]" />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6">
        {/* Brand Name - Main Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mb-2"
        >
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-bold gold-gradient-text tracking-wider">
            宝积阁
          </h1>
        </motion.div>

        {/* English Brand Name */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="text-[#C9A227]/70 text-sm md:text-base tracking-[0.3em] uppercase mb-6"
        >
          Ratnakuta Pavilion
        </motion.p>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-[#8FBC8F] text-base md:text-lg text-center mb-8 tracking-widest"
        >
          {heroConfig.subtitle}
        </motion.p>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex items-center gap-4 mb-10"
        >
          <span className="w-12 h-px bg-[#C9A227]/50" />
          <span className="text-[#C9A227] text-lg md:text-xl tracking-[0.2em]">
            {heroConfig.tagline}
          </span>
          <span className="w-12 h-px bg-[#C9A227]/50" />
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="relative mb-10"
        >
          <div className="relative w-56 h-72 md:w-64 md:h-80 lg:w-72 lg:h-96">
            <div className="absolute inset-0 bg-[#C9A227]/15 blur-3xl rounded-full scale-75" />
            <img
              src={heroConfig.heroImage}
              alt="宝积阁合香珠"
              className="relative w-full h-full object-cover rounded-lg shadow-2xl"
            />
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.a
          href="#gallery"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="group relative px-10 py-4 border border-[#C9A227] text-[#C9A227] font-semibold tracking-[0.2em] uppercase overflow-hidden transition-all duration-300 hover:text-[#0D2818]"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="relative z-10">{heroConfig.ctaText}</span>
          <motion.div
            className="absolute inset-0 bg-[#C9A227]"
            initial={{ x: '-100%' }}
            whileHover={{ x: 0 }}
            transition={{ duration: 0.3 }}
          />
        </motion.a>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#05140A] to-transparent z-20" />
    </section>
  );
}
