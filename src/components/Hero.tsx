import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Target, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)] from-primary/10 opacity-50" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-8 border border-primary/20 shadow-sm">
              <Sparkles className="h-4 w-4" />
              <span>Paid Ads & Funnel Strategist</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
              Scale Your Enrollment with <span className="text-primary">Precision Ads</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed">
              Hi, I'm <span className="text-foreground font-semibold">Liul Nigatu</span>. I turn social media traffic into qualified leads using Meta Ads and high-conversion funnels. No guesswork—just measurable growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <Button size="lg" className="h-14 px-10 text-lg font-bold group shadow-xl rounded-xl transition-all hover:scale-[1.02]" asChild>
                <a href="#case-study">
                  View Results
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-10 text-lg font-bold rounded-xl border-2 transition-all hover:bg-muted" asChild>
                <a href="#contact">Work With Me</a>
              </Button>
            </div>

            <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 gap-8">
              {[
                { label: 'Meta Ads Expert', value: 'Certified' },
                { label: 'Lead Gen', value: 'Specialist' },
                { label: 'Conversion', value: 'Focused' },
              ].map((item, i) => (
                <div key={i} className="space-y-1">
                  <p className="text-2xl font-bold text-foreground">{item.value}</p>
                  <p className="text-sm text-muted-foreground font-medium">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:ml-auto"
          >
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-[12px] border-card bg-card ring-1 ring-border">
              <img
                src="https://storage.googleapis.com/dala-prod-public-storage/attachments/ad49947b-f47e-43c2-a82c-50045cbc2d21/1778015184019_profile_photo.jpg"
                alt="Liul Nigatu - Meta Ads Strategist"
                className="w-full aspect-[4/5] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-background/90 backdrop-blur-xl p-6 rounded-2xl border border-border shadow-2xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest mb-1">CAMPAIGN IMPACT</p>
                    <p className="text-3xl font-black text-primary">87%</p>
                  </div>
                  <div className="h-14 w-14 bg-primary text-primary-foreground rounded-xl flex items-center justify-center shadow-lg">
                    <TrendingUp className="h-8 w-8" />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Background elements for premium feel */}
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-primary/20 rounded-full blur-[80px] -z-10" />
            <div className="absolute -bottom-12 -left-12 w-80 h-80 bg-primary/10 rounded-full blur-[100px] -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};