import { motion } from 'framer-motion';
import { Facebook, Layers, PieChart, Video, CheckCircle2 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const skills = [
  {
    title: 'Meta Advertising',
    description: 'Advanced Facebook & Instagram ad campaigns designed for maximum ROI and student enrollment.',
    icon: Facebook,
    color: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  },
  {
    title: 'Lead Generation',
    description: 'Structured strategies to identify, attract, and capture high-intent leads for your training center.',
    icon: PieChart,
    color: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  },
  {
    title: 'Funnel Design',
    description: 'Custom conversion funnels that guide prospects from awareness to enrollment seamlessly.',
    icon: Layers,
    color: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
  },
  {
    title: 'Content & Creatives',
    description: 'High-converting ad creatives and video content that capture attention and drive action.',
    icon: Video,
    color: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
  },
];

export const Skills = () => {
  return (
    <section id="services" className="py-32 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
          <div className="lg:col-span-5">
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors px-4 py-1.5 rounded-full">
              Our Expertise
            </Badge>
            <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight leading-tight">
              Core Systems for <span className="text-primary">Scale.</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              I specialize in the tactical execution of social media marketing that delivers tangible business outcomes and sustainable growth.
            </p>
            
            <div className="mt-10 space-y-4">
              {['Certified Meta Strategist', 'Data-Driven Optimization', 'Conversion Focused Results'].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                  </div>
                  <span className="font-bold text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full border-2 hover:border-primary/40 transition-all duration-500 bg-card shadow-sm hover:shadow-xl rounded-[2rem] group">
                  <CardHeader className="p-8">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 border transition-transform duration-500 group-hover:scale-110 ${skill.color}`}>
                      <skill.icon className="h-7 w-7" />
                    </div>
                    <CardTitle className="text-2xl font-black mb-4">{skill.title}</CardTitle>
                    <CardDescription className="text-base leading-relaxed font-medium">
                      {skill.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};