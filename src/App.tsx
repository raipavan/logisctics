import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DeskAppFrame } from './components/DeskAppFrame';
import { OperationsFilmSection } from './components/OperationsFilmSection';
import { FunctionsGridSection } from './components/FunctionsGridSection';
import { WorkflowChaptersSection } from './components/WorkflowChaptersSection';
import { CommandTourSection } from './components/CommandTourSection';
import { FaqSection } from './components/FaqSection';
import { DemoBookingSection } from './components/DemoBookingSection';
import { FooterClosing } from './components/FooterClosing';

export function App() {
  return (
    <>
      <Navbar />
      <main id="top">
        <HeroSection />
        <DeskAppFrame />
        <OperationsFilmSection />
        <FunctionsGridSection />
        <WorkflowChaptersSection />
        <CommandTourSection />
        <FaqSection />
        <DemoBookingSection />
      </main>
      <FooterClosing />
    </>
  );
}
