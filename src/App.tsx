import React, { useState } from 'react';
import {
  DESTINATIONS,
  DISHES,
  DestinationItem,
  DishItem,
  ItineraryStep
} from './data/ninhBinhData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DestinationsSection } from './components/DestinationsSection';
import { CulinarySection } from './components/CulinarySection';
import { CultureSection } from './components/CultureSection';
import { QuizGame } from './components/QuizGame';
import { ItinerarySection } from './components/ItinerarySection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedDestination, setSelectedDestination] = useState<DestinationItem | null>(null);
  const [selectedDish, setSelectedDish] = useState<DishItem | null>(null);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenStepTarget = (step: ItineraryStep) => {
    if (step.targetType === 'destination') {
      const found = DESTINATIONS.find((d) => d.id === step.targetId);
      if (found) setSelectedDestination(found);
    } else {
      const found = DISHES.find((d) => d.id === step.targetId);
      if (found) setSelectedDish(found);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2] text-[#1A261E]">
      <Navbar onNavigate={handleNavigate} />

      <main className="flex-1">
        <HeroSection onNavigate={handleNavigate} />

        <DestinationsSection
          selectedDestination={selectedDestination}
          onSelectDestination={setSelectedDestination}
        />

        <CulinarySection
          selectedDish={selectedDish}
          onSelectDish={setSelectedDish}
        />

        <CultureSection />

        <QuizGame />

        <ItinerarySection onOpenStepTarget={handleOpenStepTarget} />
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
