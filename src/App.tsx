import { Toaster } from '@/components/ui/sonner';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import BookingForm from '@/components/BookingForm';
import MenuSection from '@/components/MenuSection';
import Footer from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20 selection:text-primary">
      {/* Theme Override */}
      <style dangerouslySetInnerHTML={{ __html: `
        :root {
          --background: oklch(0.978 0.01 84.43);
          --primary: oklch(0.518 0.191 43.14);
          --secondary: oklch(0.536 0.16 57.08);
          --accent: oklch(0.383 0.088 144.15);
          --muted: oklch(0.95 0.02 85);
          --border: oklch(0.9 0.02 80);
          --ring: oklch(0.518 0.191 43.14);
          --font-serif: "Playfair Display", ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
        }
      ` }} />
      
      <Header />
      <main>
        <Hero />
        <MenuSection />
        <BookingForm />
      </main>
      <Footer />
      <Toaster position="top-center" richColors />
    </div>
  );
}

export default App;