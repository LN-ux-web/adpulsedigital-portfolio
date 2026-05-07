import { motion } from 'framer-motion';
import { Lightbulb, Workflow, Palette, Rocket, BarChart3, ChevronRight } from 'lucide-react';

const steps = [
  {
    title: 'Discovery',
    desc: 'Deep dive into your business model and audience profile.',
    icon: Lightbulb,
  },
  {
    title: 'Strategy',
    desc: 'Building custom multi-phase funnel architectures.',
    icon: Workflow,
  },
  {
    title: 'Creatives',
    desc: 'Producing ad copy and visuals that stop the scroll.',
    icon: Palette,
  },
  {
    title: 'Launch',
    desc: 'Deploying campaigns with high-precision targeting.',
    icon: Rocket,
  },
  {
    title: 'Optimize',
    desc: 'Scaling winners based on hard performance data.',
    icon: BarChart3,
  },
];

export const Process = () => {
  return (
    <section id="process" className="py-32 bg-muted/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-24">
          <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter">Our <span className="text-primary">Workflow.</span></h2>
          <p className="text-xl text-muted-foreground font-medium leading-relaxed">
            A systematic, five-stage process designed to eliminate guesswork and maximize ROI through data-driven advertising.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative group"
            >
              {/* Horizontal line for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[calc(50%+2rem)] w-full h-[2px] bg-border z-0 group-hover:bg-primary/30 transition-colors" />
              )}
              
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-3xl bg-card border-2 border-border shadow-xl flex items-center justify-center mb-8 relative transition-all duration-500 group-hover:scale-110 group-hover:border-primary group-hover:shadow-primary/10">
                  <step.icon className="h-10 w-10 text-primary" />
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-xl bg-primary text-primary-foreground text-sm font-black flex items-center justify-center shadow-lg">
                    {index + 1}
                  </div>
                </div>
                <h3 className="font-black text-2xl mb-4 tracking-tight">{step.title}</h3>
                <p className="text-muted-foreground text-base leading-relaxed font-medium">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-24 bg-primary p-12 rounded-[3rem] text-primary-foreground text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <h3 className="text-3xl font-black mb-6 relative z-10">Ready to start Phase 01?</h3>
          <button 
            className="bg-white text-primary px-10 py-5 rounded-[1.5rem] font-black text-xl shadow-2xl hover:scale-105 transition-transform relative z-10"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Book a Strategy Session
          </button>
        </div>
      </div>
    </section>
  );
};