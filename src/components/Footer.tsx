import { Facebook, Send, Twitter, Youtube } from 'lucide-react';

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

export const Footer = () => {
  const socialLinks = [
    {
      name: 'Telegram',
      url: 'https://t.me/utopia_321',
      icon: Send,
    },
    {
      name: 'Facebook',
      url: 'https://web.facebook.com/AdpulseD',
      icon: Facebook,
    },
    {
      name: 'TikTok',
      url: 'https://www.tiktok.com/@adpulsed',
      icon: TikTokIcon,
    },
  ];

  return (
    <footer className="bg-background py-20 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12">
          <div className="max-w-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                <span className="text-primary-foreground font-black text-xl">L</span>
              </div>
              <span className="text-2xl font-black tracking-tighter">Liul Nigatu</span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Helping training centers and local businesses dominate their market through strategic Meta advertising and conversion-focused systems.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 lg:gap-24">
            <div>
              <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-primary">Navigation</h4>
              <ul className="space-y-4 text-sm font-semibold">
                <li><a href="#services" className="text-muted-foreground hover:text-primary transition-colors">Services</a></li>
                <li><a href="#case-study" className="text-muted-foreground hover:text-primary transition-colors">Results</a></li>
                <li><a href="#process" className="text-muted-foreground hover:text-primary transition-colors">Our Process</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-primary">Company</h4>
              <ul className="space-y-4 text-sm font-semibold">
                <li><a href="#about" className="text-muted-foreground hover:text-primary transition-colors">About Liul</a></li>
                <li><a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-primary">Social Connect</h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a 
                    key={social.name} 
                    href={social.url} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-sm"
                    aria-label={social.name}
                  >
                    <social.icon className="h-6 w-6" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-20 pt-10 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-muted-foreground text-sm font-medium">
            &copy; {new Date().getFullYear()} Liul Nigatu Marketing. All rights reserved.
          </p>
          <div className="flex gap-8 text-sm font-medium text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};