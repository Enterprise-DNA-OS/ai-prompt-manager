import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ctaFeatureTags } from "@/lib/features-data.ts";

export function CTASection() {
  return (
    <section className="relative w-full overflow-hidden py-24 md:py-32 lg:py-40">
      {/* Background Video */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-40 dark:opacity-20"
        >
          <source src="/videos/social_sam.mckay.edna_Network_of_nodes_connected_by_glowing_lines_ea_68369123-6a21-4b9e-8697-722a42766ab7_2_compressed.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Animated Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute rounded-full opacity-40"
          style={{
            background: 'radial-gradient(circle, rgba(102, 84, 245, 0.3) 0%, rgba(102, 84, 245, 0.1) 100%)',
            left: '-10%',
            top: '20%',
            width: 400,
            height: 400,
            filter: 'blur(40px)',
          }}
          initial={{ opacity: 0, y: -150 }}
          animate={{
            opacity: 0.15,
            y: [0, -20, 0],
          }}
          transition={{
            opacity: { duration: 1.2 },
            y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
          }}
        />
        <motion.div
          className="absolute rounded-full opacity-40"
          style={{
            background: 'radial-gradient(circle, rgba(255, 127, 0, 0.2) 0%, rgba(255, 127, 0, 0.05) 100%)',
            right: '-10%',
            top: '60%',
            width: 350,
            height: 350,
            filter: 'blur(40px)',
          }}
          initial={{ opacity: 0, y: -150 }}
          animate={{
            opacity: 0.15,
            y: [0, -20, 0],
          }}
          transition={{
            opacity: { duration: 1.2 },
            y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
          }}
        />
      </div>

      {/* Dark Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/50" />

      {/* Content */}
      <div className="container relative mx-auto px-4">
        <motion.div
          className="flex flex-col items-center text-center gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Main Card with Glassmorphism */}
          <div className="w-full max-w-4xl glassmorphism rounded-3xl p-4 md:p-8 lg:p-12 shadow-xl shadow-brand/10 dark:glow-effect">
            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-foreground">
              Start Your <span className="text-brand-accent">Prompt Journey</span> Today
            </h1>

            {/* Subtitle */}
            <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-8">
              Join thousands of developers, creators, and teams building smarter AI solutions with Prompt Array.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/app/dashboard"
                className="group relative overflow-hidden bg-brand text-primary-foreground px-8 py-3.5 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-brand hover:-translate-y-1 text-lg font-semibold flex items-center gap-2 dark:hover:shadow-glow"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/app/dashboard"
                className="px-8 py-3.5 rounded-lg text-lg font-semibold border-2 border-foreground bg-foreground/10 text-foreground hover:bg-foreground/20 transition-all duration-300 hover:-translate-y-1 backdrop-blur-sm"
              >
                Learn How It Works
              </Link>
            </div>
          </div>

          {/* Feature Tags */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {ctaFeatureTags.map((tag) => (
              <div
                key={tag}
                className="px-4 py-2 rounded-full bg-foreground/10 border border-foreground/30 text-sm font-medium text-foreground backdrop-blur-sm"
              >
                ✓ {tag}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
