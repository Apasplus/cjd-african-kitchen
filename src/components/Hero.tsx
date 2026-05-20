import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, UtensilsCrossed, Star, MapPin } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[95vh] flex items-center pt-24 overflow-hidden bg-background">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -z-10 w-2/3 h-full bg-secondary/5 rounded-l-[120px] hidden lg:block" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold mb-8 border border-primary/20">
            <UtensilsCrossed className="w-4 h-4" />
            <span className="uppercase tracking-widest">The Heart of African Spice</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-serif font-bold text-foreground leading-tight mb-8">
            Authentic <span className="text-primary">African Flavors</span>, Reimagined
          </h1>
          
          <p className="text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed">
            From the vibrant streets of Lagos to the highlands of Ethiopia. Experience a curated culinary journey across the African continent, crafted with heritage and heart.
          </p>
          
          <div className="flex flex-wrap gap-5">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-10 rounded-full h-16 text-lg font-bold shadow-lg shadow-primary/20 transition-all hover:scale-105" asChild>
              <a href="#book">Reserve Your Table <ArrowRight className="ml-2 w-5 h-5" /></a>
            </Button>
            <Button size="lg" variant="outline" className="border-primary/30 text-primary hover:bg-primary/5 px-10 rounded-full h-16 text-lg font-bold transition-all" asChild>
              <a href="#menu">Explore Menu</a>
            </Button>
          </div>

          <div className="mt-16 flex flex-wrap items-center gap-8">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-14 h-14 rounded-full border-4 border-background bg-muted overflow-hidden shadow-md">
                  <img src={`https://i.pravatar.cc/150?u=african-${i}`} alt="customer" />
                </div>
              ))}
              <div className="w-14 h-14 rounded-full border-4 border-background bg-primary flex items-center justify-center text-white text-xs font-bold shadow-md">
                +2k
              </div>
            </div>
            <div>
              <div className="flex text-secondary mb-1">
                {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-sm font-bold text-foreground/80">4.9/5 from our beloved community</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-[60px] overflow-hidden shadow-2xl rotate-2 border-[12px] border-white">
            <img 
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/208e45cc-69cd-49bc-8f42-753f9310975c/african-food-feast-hero-37a4bf67-1778699876671.webp" 
              alt="Authentic African Spread" 
              className="w-full h-auto object-cover aspect-[4/5]"
            />
          </div>
          
          {/* Floating Feature Card */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-12 -left-12 z-20 bg-white p-8 rounded-[32px] shadow-2xl max-w-[260px] border border-muted"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Our Origin</p>
                <p className="text-sm font-bold text-foreground">Lagos & Addis</p>
              </div>
            </div>
            <p className="text-foreground text-sm leading-relaxed italic">
              "The Jollof rice tastes exactly like home. Simply magical."
            </p>
          </motion.div>

          {/* Pattern Decoration */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/10 rounded-full -z-10 animate-pulse" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;