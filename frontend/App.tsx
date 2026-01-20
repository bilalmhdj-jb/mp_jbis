import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Partners } from './components/Partners';
import { Stats } from './components/Stats';
import { Mentors } from './components/Mentors';
import { Curriculum } from './components/Curriculum';
import { Pricing } from './components/Pricing';
import { Testimonials } from './components/Testimonials';
import { VideoTestimonials } from './components/VideoTestimonials';
import { Footer } from './components/Footer';
import { AISearch } from './components/AISearch';
import { ProblemSolution } from './components/ProblemSolution';
import { HowItWorks } from './components/HowItWorks';
import { FAQ } from './components/FAQ';
import { DashboardPreview } from './components/DashboardPreview';
import { Community } from './components/Community';
import { Roadmap } from './components/Roadmap';

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-red-500/30">
      <div className="hero-glow" />
      <Navbar />
      
      <main>
        <Hero />
        <Partners />
        <ProblemSolution />
        <DashboardPreview />
        <Stats />
        <Roadmap />
        <Curriculum />
        <Mentors />
        <Community />
        <VideoTestimonials />
        <AISearch />
        <Pricing />
        <FAQ />
        <Testimonials />
      </main>

      <Footer />
    </div>
  );
};

export default App;