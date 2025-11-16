import Hero from '../components/Home/Hero';
import Features from '../components/Home/Features';
import Destinations from '../components/Home/Destinations';
import Testimonials from '../components/Home/Testimonials';

export default function Home() {
  return (
    <main className="bg-slate-900 min-h-screen">
      <Hero />
      <Features />
      <Destinations />
      <Testimonials />
    </main>
  );
} 