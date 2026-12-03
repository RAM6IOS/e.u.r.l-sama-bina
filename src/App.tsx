/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ApproachSection } from './components/ApproachSection';
import { ContactSection } from './components/ContactSection';
import { CtaBanner } from './components/CtaBanner';
import { EngagementsSection } from './components/EngagementsSection';
import { EquipmentSection } from './components/EquipmentSection';
import { ExpertiseModal } from './components/ExpertiseModal';
import { ExpertisesSection } from './components/ExpertisesSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PortfolioLightbox } from './components/PortfolioLightbox';
import { PortfolioSection } from './components/PortfolioSection';
import { QuoteFormSection } from './components/QuoteFormSection';
import { type ExpertiseItem, type PortfolioItem } from './data/samaBinaData';

export default function App() {
  const [selectedExpertise, setSelectedExpertise] = useState<ExpertiseItem | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    item: PortfolioItem;
    items: PortfolioItem[];
  } | null>(null);
  const [preselectedProjectType, setPreselectedProjectType] = useState<string | undefined>(
    undefined
  );

  const handleRequestQuoteFromModal = (projectType: string) => {
    setSelectedExpertise(null);
    setPreselectedProjectType(projectType);
    const devisSection = document.getElementById('devis');
    if (devisSection) {
      devisSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background">
      <Header />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ExpertisesSection onSelectExpertise={setSelectedExpertise} />
        <ApproachSection />
        <PortfolioSection
          onOpenLightbox={(item, filteredItems) =>
            setLightboxState({ item, items: filteredItems })
          }
        />
        <EquipmentSection />
        <EngagementsSection />
        <CtaBanner />
        <QuoteFormSection preselectedType={preselectedProjectType} />
        <ContactSection />
      </main>

      <Footer onSelectExpertise={setSelectedExpertise} />

      <ExpertiseModal
        expertise={selectedExpertise}
        onClose={() => setSelectedExpertise(null)}
        onRequestQuote={handleRequestQuoteFromModal}
      />

      <PortfolioLightbox
        item={lightboxState?.item ?? null}
        items={lightboxState?.items ?? []}
        onClose={() => setLightboxState(null)}
        onNavigate={(nextItem) =>
          setLightboxState((prev) => (prev ? { ...prev, item: nextItem } : null))
        }
      />
    </div>
  );
}
