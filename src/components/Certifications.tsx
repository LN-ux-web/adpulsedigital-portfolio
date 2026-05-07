import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Award, Download, ExternalLink, GraduationCap, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const Certifications = () => {
  const pdfUrl = "https://storage.googleapis.com/dala-prod-public-storage/attachments/ad49947b-f47e-43c2-a82c-50045cbc2d21/1778050091150_Social_Media_Marketing_Agency_Master_Class__Liul__1_.pdf";
  const imageUrl = "https://storage.googleapis.com/dala-prod-public-storage/attachments/ad49947b-f47e-43c2-a82c-50045cbc2d21/1778050496338_image.png";

  const topics = [
    "Social Media Marketing",
    "Lead Generation",
    "Facebook Advertising",
    "Sales & Business Blueprint"
  ];

  return (
    <section id="certifications" className="py-32 bg-muted/20 relative overflow-hidden">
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
                src={imageUrl}
                alt="Certificate of program completion for Social Media Marketing program from Khilx, awarded to Liul Nigatu with distinction." 
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8">
                <div className="bg-white/90 backdrop-blur p-4 rounded-2xl shadow-xl flex items-center gap-3">
                  <Award className="h-6 w-6 text-primary" />
                  <p className="font-black text-primary">Certified Expert</p>
                </div>
              </div>
            </div>
            
            {/* Background elements */}
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 px-4 py-1.5 rounded-full uppercase tracking-widest text-[10px] font-black">Professional Training</Badge>
            <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tight leading-tight">
              I've <span className="text-primary">Learned.</span>
            </h2>
            <div className="space-y-6 text-xl text-muted-foreground leading-relaxed font-medium mb-10">
              <p>
                To provide the highest level of service, I've mastered the latest industry standards through intensive, results-oriented training.
              </p>
              
              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-foreground">SMMA Master Class</h3>
                    <p className="text-primary font-bold">Khilx</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                  {topics.map((topic, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span className="text-sm font-bold text-muted-foreground">{topic}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button asChild className="h-14 px-8 text-base font-bold group shadow-xl rounded-xl transition-all hover:scale-[1.02]">
                <a href={pdfUrl} target="_blank" rel="noopener noreferrer">
                  <Download className="mr-2 h-5 w-5" />
                  Download Certificate
                </a>
              </Button>
              <Button variant="outline" asChild className="h-14 px-8 text-base font-bold rounded-xl border-2 transition-all hover:bg-muted">
                <a href={pdfUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-5 w-5" />
                  Verify Online
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};