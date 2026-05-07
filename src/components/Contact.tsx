import { motion } from 'framer-motion';
import { Phone, Send, Facebook, MessageSquare, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

export const Contact = () => {
  const handleCopy = async (text: string, label: string) => {
    try {
      if (!navigator.clipboard) {
        throw new Error('Clipboard API not available');
      }
      await navigator.clipboard.writeText(text);
      toast.success(`${label} copied to clipboard!`);
    } catch (err) {
      console.error('Failed to copy text: ', err);
      toast.error(`Could not copy ${label.toLowerCase()}. Please copy manually: ${text}`);
    }
  };

  const socials = [
    { name: 'Telegram', url: 'https://t.me/utopia_321', icon: Send, color: 'bg-blue-500' },
    { name: 'Facebook', url: 'https://web.facebook.com/AdpulseD', icon: Facebook, color: 'bg-[#1877F2]' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@adpulsed', icon: TikTokIcon, color: 'bg-black' },
  ];

  return (
    <section id="contact" className="py-32 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-from)_0%,_transparent_50%)] from-white/10 opacity-30" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto"
        >
          <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter">Let's Build Your <br /> <span className="opacity-70">Growth Engine</span></h2>
          <p className="text-xl md:text-2xl text-primary-foreground/80 mb-16 leading-relaxed font-medium">
            Ready to turn your social media presence into a high-performance lead generation machine? Let's discuss your scaling strategy.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-[2rem] border border-white/20 hover:bg-white/15 transition-all group">
              <div className="h-16 w-16 bg-white rounded-2xl flex items-center justify-center text-primary mb-6 shadow-xl">
                <Phone className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Direct Line</h3>
              <p className="text-primary-foreground/70 mb-8">Call or text for immediate inquiries</p>
              <Button
                size="lg"
                variant="secondary"
                className="w-full h-16 text-xl font-black rounded-2xl flex gap-3 shadow-2xl transition-transform active:scale-95"
                onClick={() => window.open('tel:0989979166')}
              >
                09 89 97 91 66
                <ArrowUpRight className="h-5 w-5" />
              </Button>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-8 rounded-[2rem] border border-white/20 hover:bg-white/15 transition-all">
              <div className="h-16 w-16 bg-white rounded-2xl flex items-center justify-center text-primary mb-6 shadow-xl">
                <Send className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Social Pulse</h3>
              <p className="text-primary-foreground/70 mb-8">Join me on official channels</p>
              <div className="grid grid-cols-3 gap-4">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`h-16 flex items-center justify-center rounded-2xl ${social.color} text-white hover:scale-110 transition-transform shadow-xl`}
                    title={social.name}
                  >
                    <social.icon className="h-7 w-7" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-12">
            <button 
              type="button"
              onClick={() => handleCopy('0989979166', 'Phone number')}
              className="flex items-center gap-3 font-bold hover:opacity-100 transition-opacity bg-white/10 px-6 py-3 rounded-full"
            >
              <MessageSquare className="h-5 w-5 text-secondary" />
              <span>SMS Priority</span>
            </button>
            <div className="flex items-center gap-3 font-bold bg-white/10 px-6 py-3 rounded-full">
              <div className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />
              <span>Active: Mon — Sat</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};