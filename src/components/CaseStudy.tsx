import { motion } from 'framer-motion';
import { CheckCircle2, TrendingUp, Search, MousePointer2, UserPlus, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export const CaseStudy = () => {
  return (
    <section id="case-study" className="py-32 overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Badge variant="outline" className="mb-6 px-4 py-1.5 rounded-full border-primary/30 text-primary font-bold">Featured Case Study</Badge>
            <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tight leading-tight">
              Scaling <span className="text-primary">AdPulse Digital</span> Awareness
            </h2>
            
            <div className="space-y-10">
              <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                <h3 className="text-xl font-bold mb-3 flex items-center gap-3">
                  <span className="w-2 h-8 bg-primary rounded-full shrink-0" />
                  The Objective
                </h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Transitioning a new brand from zero visibility to a dominant market presence through aggressive reach campaigns and strategic retargeting.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                  <span className="w-2 h-8 bg-primary rounded-full shrink-0" />
                  Multi-Phase Architecture
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {[
                    { title: 'Phase 01', label: 'Awareness', icon: Search },
                    { title: 'Phase 02', label: 'Retargeting', icon: MousePointer2 },
                    { title: 'Phase 03', label: 'Conversion', icon: UserPlus },
                  ].map((phase, idx) => (
                    <div key={idx} className="bg-muted/50 p-5 rounded-2xl border border-border group hover:border-primary/50 transition-colors">
                      <div className="h-10 w-10 rounded-xl bg-background border border-border flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <phase.icon className="h-5 w-5" />
                      </div>
                      <p className="text-xs font-black text-primary uppercase mb-1">{phase.title}</p>
                      <p className="font-bold text-sm">{phase.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold flex items-center gap-3">
                  <span className="w-2 h-8 bg-primary rounded-full shrink-0" />
                  The Results
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    'Campaign Impact: 87%',
                    'CPC: Optimized to $0.32',
                    'Engagement: 5,208+ Views',
                    'High-Intent Lead Capture'
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-muted-foreground bg-card p-3 rounded-xl border border-border">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                      <span className="text-sm font-semibold">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button size="lg" className="rounded-xl px-8 h-14 font-bold shadow-lg" asChild>
                <a href="#results">View Full Performance <ExternalLink className="ml-2 h-4 w-4" /></a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-card border-4 border-card rounded-[2.5rem] overflow-hidden shadow-2xl ring-1 ring-border">
              <div className="p-8 bg-muted/30 border-b border-border">
                <div className="flex items-center justify-between">
                  <h4 className="font-black text-lg flex items-center gap-2">
                    <TrendingUp className="h-6 w-6 text-primary" />
                    Live Campaign Snapshot
                  </h4>
                  <Badge className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold">
                    Active & Scaling
                  </Badge>
                </div>
              </div>
              <div className="p-2">
                <img 
                  src="https://storage.googleapis.com/dala-prod-public-storage/attachments/ad49947b-f47e-43c2-a82c-50045cbc2d21/1778016868554_image.png" 
                  alt="Real Campaign Performance"
                  className="w-full h-auto rounded-b-[2rem]"
                />
              </div>
            </div>
            {/* Premium decoration */}
            <div className="absolute -z-10 -bottom-10 -right-10 w-full h-full bg-primary/10 rounded-[3rem] blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};