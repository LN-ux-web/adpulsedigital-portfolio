import { motion } from 'framer-motion';
import { TrendingUp, Users, Target, BarChart3, ChevronRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const results = [
  {
    title: 'Campaign Performance',
    metric: '5.98K',
    label: 'Impressions',
    submetric: '5.43K',
    sublabel: 'Total Reach',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/attachments/ad49947b-f47e-43c2-a82c-50045cbc2d21/1778016868554_image.png',
    description: 'Post performance data showing high visibility and efficient reach over a 6-day period.',
  },
  {
    title: 'Audience Targeting',
    metric: '86%',
    label: 'Men (Primary)',
    submetric: '$0.32',
    sublabel: 'Cost per Result',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/attachments/ad49947b-f47e-43c2-a82c-50045cbc2d21/1778017074259_image.png',
    description: 'Highly optimized age and gender distribution resulting in low lead acquisition costs.',
  },
  {
    title: 'Platform Placement',
    metric: 'Facebook',
    label: 'Top Platform',
    submetric: 'Instagram',
    sublabel: 'Secondary Focus',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/attachments/ad49947b-f47e-43c2-a82c-50045cbc2d21/1778017094089_image.png',
    description: 'Cross-platform placement analysis highlighting dominant engagement on Meta platforms.',
  },
];

export const Results = () => {
  return (
    <section id="results" className="py-32 bg-muted/30 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <Badge className="mb-4 px-3 py-1 rounded-full bg-primary/10 text-primary border-primary/20">Verified Data</Badge>
            <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Real Results. <span className="text-primary">Real Growth.</span></h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              No fluff, no vanity metrics. I focus on the numbers that move the needle for your business.
            </p>
          </div>
          
          <div className="flex items-center gap-12 bg-card p-8 rounded-3xl border border-border shadow-xl">
            <div className="text-center">
              <p className="text-4xl font-black text-primary">8</p>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">Initial Views</p>
            </div>
            <ChevronRight className="text-muted-foreground h-6 w-6" />
            <div className="text-center">
              <p className="text-4xl font-black text-foreground">5,208</p>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">Post Campaign</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {results.map((result, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="h-full overflow-hidden border-border bg-card shadow-lg hover:shadow-2xl transition-all duration-500 rounded-3xl group">
                <div className="aspect-video overflow-hidden border-b border-border">
                  <img 
                    src={result.image} 
                    alt={result.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <p className="text-3xl font-black tracking-tight">{result.metric}</p>
                      <p className="text-sm font-bold text-muted-foreground">{result.label}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-black tracking-tight text-primary">{result.submetric}</p>
                      <p className="text-sm font-bold text-muted-foreground">{result.sublabel}</p>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{result.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{result.description}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-4 gap-6">
          {[ 
            { icon: BarChart3, label: 'Analytics Driven', value: '100%' },
            { icon: Users, label: 'Campaign Impact', value: '87%' },
            { icon: Target, label: 'Precise Targeting', value: 'Meta' },
            { icon: TrendingUp, label: 'ROI Focused', value: 'High' },
          ].map((stat, i) => (
            <div key={i} className="bg-card p-6 rounded-2xl border border-border flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <stat.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                <p className="text-xl font-black">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};