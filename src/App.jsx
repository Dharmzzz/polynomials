import Navbar from './components/Navbar';
import HeroAndAnatomy from './components/HeroAndAnatomy';
import StructVsArraySection from './components/StructVsArraySection';
import AdditionVisualizer from './components/AdditionVisualizer';
import MultiplicationVisualizer from './components/MultiplicationVisualizer';
import ApplicationsSection from './components/ApplicationsSection';
import CompleteProgramsSection from './components/CompleteProgramsSection';
import { Braces } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-sand-50 text-cocoa-900">
      <Navbar />

      <main>
        <HeroAndAnatomy />
        <StructVsArraySection />
        <AdditionVisualizer />
        <MultiplicationVisualizer />
        <ApplicationsSection />
        <CompleteProgramsSection />
      </main>

      <footer className="border-t border-sand-200 bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-turquoise-600 text-white">
              <Braces className="h-4 w-4" />
            </span>
            <span className="text-sm font-bold text-cocoa-900">
              PolyStruct <span className="text-turquoise-600">C</span>
            </span>
          </div>
          <p className="text-sm font-semibold text-cocoa-700">
            By Dharmith KIshan
          </p>
        </div>
      </footer>
    </div>
  );
}
