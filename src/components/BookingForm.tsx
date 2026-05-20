import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { format } from 'date-fns';
import { CalendarIcon, Clock, Users, Utensils, Send, CheckCircle2, MapPin } from 'lucide-react';
import { toast } from 'sonner';

const BookingForm = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      toast.success('Reservation Received!', {
        description: "We've sent a confirmation code to your phone.",
      });
    }, 1500);
  };

  if (isSuccess) {
    return (
      <section id="book" className="py-32 bg-white">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-16 rounded-[60px] bg-primary/5 border-2 border-dashed border-primary/20"
          >
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 className="w-12 h-12 text-primary" />
            </div>
            <h2 className="text-4xl font-serif font-bold text-foreground mb-6">Table Reserved!</h2>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              Thank you for choosing CJD Jolly. We're preparing for your arrival on {date ? format(date, 'PPP') : 'your selected date'}. Welcome to the family!
            </p>
            <Button 
              variant="outline" 
              className="border-primary text-primary hover:bg-primary hover:text-white rounded-full px-10 h-14 font-bold"
              onClick={() => setIsSuccess(false)}
            >
              Make Another Booking
            </Button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="book" className="py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto bg-white rounded-[60px] shadow-2xl shadow-primary/5 overflow-hidden grid lg:grid-cols-2 border border-muted">
          
          {/* Left Side: Info */}
          <div className="bg-primary p-16 text-white flex flex-col justify-between relative overflow-hidden">
            {/* Organic Pattern Decoration */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -mr-40 -mt-40 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full -ml-32 -mb-32 blur-3xl" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-10">
                <Utensils className="w-8 h-8" />
              </div>
              <h2 className="text-5xl font-serif font-bold mb-8 leading-tight">Join Our Communal Table</h2>
              <p className="text-white/80 text-xl mb-12 leading-relaxed">
                Experience the true warmth of African hospitality. Secure your spot at our table and let us treat you like royalty.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-white/90" />
                  </div>
                  <div>
                    <p className="text-lg font-bold">Dinner Service</p>
                    <p className="text-white/70">Mon-Sun: 12:00 PM - 11:00 PM</p>
                  </div>
                </div>
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-white/90" />
                  </div>
                  <div>
                    <p className="text-lg font-bold">Location</p>
                    <p className="text-white/70">Victoria Island, Lagos</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative z-10 mt-16 pt-10 border-t border-white/20">
              <p className="text-lg opacity-90 italic leading-relaxed">
                "The atmosphere is as warm as the Jollof rice. A must-visit for anyone craving authentic soul food."
              </p>
              <p className="mt-4 font-bold">- Amara K.</p>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="p-10 md:p-16 bg-white">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label htmlFor="name" className="text-sm font-bold uppercase tracking-wider">Full Name</Label>
                  <Input id="name" placeholder="John Doe" required className="bg-background border-border h-14 rounded-2xl px-6" />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="phone" className="text-sm font-bold uppercase tracking-wider">Phone Number</Label>
                  <Input id="phone" type="tel" placeholder="+234 ..." required className="bg-background border-border h-14 rounded-2xl px-6" />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label className="text-sm font-bold uppercase tracking-wider">Select Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full h-14 justify-start text-left font-normal bg-background border-border rounded-2xl px-6"
                      >
                        <CalendarIcon className="mr-3 h-5 w-5 text-primary" />
                        {date ? format(date, 'PPP') : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                        className="rounded-2xl border-border"
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-3">
                  <Label htmlFor="time" className="text-sm font-bold uppercase tracking-wider">Service Time</Label>
                  <Select required>
                    <SelectTrigger className="bg-background border-border h-14 rounded-2xl px-6">
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      {['12:00', '13:30', '18:00', '19:30', '21:00'].map(t => (
                        <SelectItem key={t} value={t}>{t} PM</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label htmlFor="guests" className="text-sm font-bold uppercase tracking-wider">Party Size</Label>
                  <Select required>
                    <SelectTrigger className="bg-background border-border h-14 rounded-2xl px-6">
                      <SelectValue placeholder="How many?" />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 4, 6, 8, 10, 12].map(n => (
                        <SelectItem key={n} value={n.toString()}>{n} {n === 1 ? 'Guest' : 'Guests'}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-3">
                  <Label htmlFor="email" className="text-sm font-bold uppercase tracking-wider">Email (Optional)</Label>
                  <Input id="email" type="email" placeholder="john@example.com" className="bg-background border-border h-14 rounded-2xl px-6" />
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="requests" className="text-sm font-bold uppercase tracking-wider">Special Requests</Label>
                <Textarea id="requests" placeholder="Tell us about birthdays, allergies, or seating preferences..." className="bg-background border-border min-h-[120px] rounded-2xl px-6 py-4" />
              </div>

              <Button type="submit" disabled={isSubmitting} className="w-full h-16 bg-primary hover:bg-primary/90 text-white text-lg font-bold rounded-2xl shadow-xl shadow-primary/20 transition-all hover:scale-[1.02]">
                {isSubmitting ? 'Confirming...' : (
                  <>
                    Confirm My Reservation <Send className="ml-2 w-5 h-5" />
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;