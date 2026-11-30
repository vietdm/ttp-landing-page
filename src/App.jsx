import Compare from './components/Compare.jsx';
import DayAfter from './components/DayAfter.jsx';
import Faq from './components/Faq.jsx';
import Fit from './components/Fit.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Layers from './components/Layers.jsx';
import LeadForm from './components/LeadForm.jsx';
import MobileBar from './components/MobileBar.jsx';
import Pains from './components/Pains.jsx';
import Pricing from './components/Pricing.jsx';
import Process from './components/Process.jsx';
import Promises from './components/Promises.jsx';
import Proof from './components/Proof.jsx';
import Team from './components/Team.jsx';
import WhatYouGet from './components/WhatYouGet.jsx';
import { NeedProvider } from './lib/need.jsx';
import { useReveal } from './lib/useReveal.js';

// Thứ tự các phần = thứ tự câu hỏi trong đầu ba mẹ (xem docs/landing-brief.md).
export default function App({ submitLead }) {
  useReveal();
  return (
    <NeedProvider>
      <Header />
      <main>
        <Hero />
        <Pains />
        <DayAfter />
        <Layers />
        <Proof />
        <WhatYouGet />
        <Process />
        <Compare />
        <Fit />
        <Pricing />
        <Promises />
        <Team />
        <Faq />
        <LeadForm submit={submitLead} />
      </main>
      <Footer />
      <MobileBar />
    </NeedProvider>
  );
}
