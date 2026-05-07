import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Target, TrendingUp, ShieldCheck } from 'lucide-react';

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-card ring-1 ring-border">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/8777f5a7-7d27-448c-8899-93037bf131d7/meta-ads-mockup-ead3ea20-1778000303513.webp" 
                alt="Strategy Session Dashboard" 
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 flex gap-4">
                <div className="bg-white/90 backdrop-blur p-4 rounded-2xl shadow-xl flex items-center gap-3">
                  <Target className="h-6 w-6 text-primary" />
                  <p className="font-black text-primary">Goal Oriented</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 px-4 py-1.5 rounded-full">The Strategist</Badge>
            <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tight leading-tight">
              Precision Driven <br /> <span className="text-primary">Growth Partner.</span>
            </h2>
            <div className="space-y-6 text-xl text-muted-foreground leading-relaxed font-medium">
              <p>
                I'm <span className="text-foreground font-black">Liul Nigatu</span>, a Social Media Marketer specializing in high-performance Meta Advertising. I don't just "manage social media"—I build engineered growth systems.
              </p>
              <p>
                My approach is rooted in hard data and conversion psychology. I help training centers and local businesses turn attention into profit using precision targeting and conversion-optimized funnels.
              </p>
            </div>
            
            <div className="mt-12 grid grid-cols-2 gap-8">
              <div className="p-6 rounded-[2rem] bg-muted/50 border border-border">
                <TrendingUp className="h-8 w-8 text-primary mb-4" />
                <p className="text-4xl font-black text-foreground mb-1">100%</p>
                <p className="text-xs text-muted-foreground font-black uppercase tracking-widest">Data Focused</p>
              </div>
              <div className="p-6 rounded-[2rem] bg-muted/50 border border-border">
                <ShieldCheck className="h-8 w-8 text-primary mb-4" />
                <p className="text-4xl font-black text-foreground mb-1">ROI</p>
                <p className="text-xs text-muted-foreground font-black uppercase tracking-widest">Performance First</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};