import Navbar from './components/Navbar';
import HeroAndAnatomy from './components/HeroAndAnatomy';
import StructVsArraySection from './components/StructVsArraySection';
import AdditionVisualizer from './components/AdditionVisualizer';
import MultiplicationVisualizer from './components/MultiplicationVisualizer';
import ApplicationsSection from './components/ApplicationsSection';
import CompleteProgramsSection from './components/CompleteProgramsSection';
import LegalFooter from './components/LegalFooter';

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

      <LegalFooter />
    </div>
  );
}
