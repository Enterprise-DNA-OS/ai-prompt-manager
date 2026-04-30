import { motion } from 'framer-motion';

export function FeatureCard({ feature, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group"
    >
      {/* Image Card */}
      <div className="relative h-72 rounded-xl overflow-hidden mb-6 shadow-md">
        <img
          src={feature.image}
          alt={feature.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

        {/* Text Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
          <h3 className="text-white text-2xl font-semibold mb-1">{feature.title}</h3>
          <p className="text-white/90 text-sm">{feature.subtitle}</p>
        </div>
      </div>

      {/* Bullets Below */}
      <div className="space-y-3 px-2">
        {feature.bullets.map((bullet, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.2 + idx * 0.05 }}
            viewport={{ once: true }}
            className="flex items-start gap-3 p-3 bg-card rounded-lg border border-border"
          >
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-brand-pink mt-2 flex-shrink-0" />
            <p className="text-muted-foreground text-sm">{bullet}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
