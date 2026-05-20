import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Flame, Utensils } from 'lucide-react';

const menuItems = [
  {
    title: 'Jollof Rice Feast',
    description: 'The legendary West African smoky tomato rice, served with tender grilled chicken, fried plantains, and a side of crisp slaw.',
    price: '$24',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/208e45cc-69cd-49bc-8f42-753f9310975c/jollof-rice-and-chicken-c0cfbcb2-1778699874999.webp',
    heat: 3,
    tag: 'Signature',
  },
  {
    title: 'Egusi & Pounded Yam',
    description: 'Rich Nigerian melon seed soup with spinach, crayfish, and assorted meats. Served with a smooth, fluffy mound of pounded yam.',
    price: '$26',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/208e45cc-69cd-49bc-8f42-753f9310975c/egusi-soup-and-pounded-yam-a01b72a5-1778699874540.webp',
    heat: 2,
    tag: 'Authentic',
  },
  {
    title: 'Beef Suya Skewers',
    description: 'Thinly sliced beef marinated in our house-made kuli-kuli (peanut) spice blend, grilled over open flames. Served with red onions.',
    price: '$18',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/208e45cc-69cd-49bc-8f42-753f9310975c/beef-suya-skewers-3f31a74a-1778699875466.webp',
    heat: 4,
    tag: 'Street Favorite',
  },
  {
    title: 'Injera & Doro Wat',
    description: 'Ethiopian sourdough flatbread topped with slow-cooked spicy chicken stew and hard-boiled eggs. A communal dining classic.',
    price: '$22',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/208e45cc-69cd-49bc-8f42-753f9310975c/injera-and-doro-wat-9b661c13-1778699874087.webp',
    heat: 4,
    tag: 'Tradition',
  },
];

const MenuSection = () => {
  return (
    <section id="menu" className="py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-primary font-bold uppercase tracking-[0.2em] text-sm mb-4">
              <span className="w-12 h-[2px] bg-primary" />
              Culinary Heritage
            </div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-8">
              From Our <span className="text-primary italic">Grandmother's</span> Kitchen
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Our recipes have been passed down through generations. We source our spices directly from markets in Ghana, Nigeria, and Ethiopia to ensure every bite is authentic.
            </p>
          </div>
          <div className="hidden md:block">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-full px-10 h-14 font-bold">
              View Full Menu
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Card className="group border-none shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden rounded-[40px] bg-background">
                <CardContent className="p-0">
                  <div className="relative h-72 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-6 right-6">
                      <div className="flex flex-col gap-1 bg-white/90 backdrop-blur-sm p-2 rounded-2xl">
                        {Array.from({ length: item.heat }).map((_, i) => (
                          <Flame key={i} className="w-4 h-4 text-primary fill-primary" />
                        ))}
                      </div>
                    </div>
                    <div className="absolute bottom-6 left-6">
                      <Badge className="bg-primary text-white border-none rounded-full px-4 py-1.5 shadow-lg">
                        {item.tag}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">{item.title}</h3>
                      <span className="text-xl font-serif font-bold text-secondary">{item.price}</span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Cultural Feature */}
        <div className="mt-32 relative rounded-[60px] overflow-hidden group">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/208e45cc-69cd-49bc-8f42-753f9310975c/african-food-feast-hero-37a4bf67-1778699876671.webp" 
            alt="Restaurant Cultural Experience" 
            className="w-full h-[600px] object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent flex items-end p-8 md:p-20">
            <div className="max-w-3xl text-white">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <Utensils className="w-8 h-8" />
                </div>
                <h3 className="text-4xl md:text-5xl font-serif font-bold">The Communal Table</h3>
              </div>
              <p className="text-white/90 text-xl leading-relaxed">
                In Africa, food is more than sustenance; it's a celebration of community. Join us for a dining experience where every meal is shared, every story is heard, and every guest is family.
              </p>
              <Button className="mt-10 bg-white text-primary hover:bg-white/90 px-10 rounded-full h-14 font-bold">
                Discover Our Story
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;