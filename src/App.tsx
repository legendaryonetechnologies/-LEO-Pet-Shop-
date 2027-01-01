import { useState } from 'react';
import { AppointmentSection } from './components/AppointmentSection';
import { DetailModal, type ModalPayload } from './components/DetailModal';
import { FeaturedGearSection } from './components/FeaturedGearSection';
import { Footer } from './components/Footer';
import { GroomingSection } from './components/GroomingSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ShopSection } from './components/ShopSection';
import { VisitFaqSection } from './components/VisitFaqSection';
import { catalogItems, groomingServices } from './data/catalog';
import type { CategoryFilter, GroomingService, PetFilter } from './types/shop';

export default function App() {
  const [petFilter, setPetFilter] = useState<PetFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [shortlistIds, setShortlistIds] = useState<string[]>([]);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    groomingServices[0].id
  );
  const [modalPayload, setModalPayload] = useState<ModalPayload>(null);

  const toggleShortlist = (id: string) => {
    setShortlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleResetFilters = () => {
    setPetFilter('all');
    setCategoryFilter('all');
    setSearchQuery('');
  };

  const handleSelectGroomingService = (service: GroomingService) => {
    setSelectedServiceId(service.id);
    const target = document.getElementById('appointment');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleJumpToCatalog = (catalogId?: string) => {
    if (catalogId) {
      const match = catalogItems.find((item) => item.id === catalogId);
      if (match) {
        setModalPayload({ kind: 'catalog', item: match });
        return;
      }
    }
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-cream text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-pine focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header shortlistCount={shortlistIds.length} />

      <main id="main-content">
        <HeroSection />

        <ShopSection
          petFilter={petFilter}
          categoryFilter={categoryFilter}
          searchQuery={searchQuery}
          shortlistIds={shortlistIds}
          onPetFilterChange={setPetFilter}
          onCategoryFilterChange={setCategoryFilter}
          onSearchChange={setSearchQuery}
          onResetFilters={handleResetFilters}
          onToggleShortlist={toggleShortlist}
          onOpenDetail={(item) => setModalPayload({ kind: 'catalog', item })}
        />

        <FeaturedGearSection
          onOpenLightbox={(item) => setModalPayload({ kind: 'featured', item })}
          onJumpToCatalog={handleJumpToCatalog}
        />

        <GroomingSection
          selectedServiceId={selectedServiceId}
          onSelectService={handleSelectGroomingService}
        />

        <AppointmentSection
          shortlistIds={shortlistIds}
          selectedServiceId={selectedServiceId}
          onSelectedServiceChange={setSelectedServiceId}
          onRemoveShortlistItem={(id) =>
            setShortlistIds((prev) => prev.filter((item) => item !== id))
          }
          onClearShortlist={() => setShortlistIds([])}
        />

        <VisitFaqSection />
      </main>

      <Footer />

      <DetailModal
        payload={modalPayload}
        shortlistIds={shortlistIds}
        onClose={() => setModalPayload(null)}
        onToggleShortlist={toggleShortlist}
      />
    </div>
  );
}
