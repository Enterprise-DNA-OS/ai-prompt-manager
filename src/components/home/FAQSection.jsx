import { motion } from 'framer-motion';
import { features } from "@/lib/features-data.ts";
import { FeatureCard } from './FeatureCard';

export function FAQSection() {
  return (
    <section id="why-prompt-array" className="py-20 md:py-32 bg-background">
      <div className="container max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-20"
        >
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-brand/10 border border-brand/20 mb-6">
            <span className="text-xs font-medium text-brand">Why Choose Us</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Why Choose <span className="text-brand-accent">Prompt Array</span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover why thousands of developers, creators, and teams trust Prompt Array for their AI prompt management needs.
          </p>
        </motion.div>

        {/* Features Grid with Images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
