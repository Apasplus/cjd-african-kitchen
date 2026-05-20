import { UtensilsCrossed, Instagram, Facebook, Twitter, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-foreground text-background pt-32 pb-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="space-y-8">
            <a href="#home" className="flex items-center gap-3 group">
              <div className="bg-primary p-2 rounded-2xl">
                <UtensilsCrossed className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-serif font-bold tracking-tight text-white">
                  CJD <span className="text-primary">JOLLY</span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-muted-foreground -mt-1">
                  African Spice
                </span>
              </div>
            </a>
            <p className="text-muted-foreground leading-relaxed text-lg">
              Celebrating the vibrant culinary heritage of Africa. We bring authentic flavors and communal spirit to every table since 2015.
            </p>
            <div className="flex gap-5">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-primary transition-all duration-300 group shadow-lg"
                >
                  <Icon className="w-6 h-6 text-white group-hover:scale-110" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xl font-serif font-bold mb-8 text-white">Experience</h4>
            <ul className="space-y-5">
              {['Home', 'Our Story', 'The Menu', 'Private Dining', 'Gift Cards'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors flex items-center justify-between group">
                    {item}
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-serif font-bold mb-8 text-white">Find Us</h4>
            <ul className="space-y-6">
              <li className="flex gap-4 text-muted-foreground">
                <MapPin className="w-6 h-6 text-primary shrink-0" />
                <span className="text-lg leading-snug">7 African Pulse Way, Victoria Island, Lagos</span>
              </li>
              <li className="flex gap-4 text-muted-foreground">
                <Phone className="w-6 h-6 text-primary shrink-0" />
                <span className="text-lg">+234 (0) 800-SPICY-AFRICA</span>
              </li>
              <li className="flex gap-4 text-muted-foreground">
                <Mail className="w-6 h-6 text-primary shrink-0" />
                <span className="text-lg">hello@cjdjolly.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-serif font-bold mb-8 text-white">Join Our Circle</h4>
            <p className="text-muted-foreground mb-6 text-lg">Subscribe for secret recipes and cultural event invites.</p>
            <div className="space-y-4">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 w-full focus:ring-2 focus:ring-primary outline-none text-white transition-all"
              />
              <button className="bg-primary hover:bg-primary/90 text-white font-bold w-full py-4 rounded-2xl transition-all shadow-lg shadow-primary/20 uppercase tracking-widest text-sm">
                Subscribe Now
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-muted-foreground text-sm">
          <p>\u00a9 {new Date().getFullYear()} CJD JOLLY AFRICAN SPICE. Handcrafted with passion.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;