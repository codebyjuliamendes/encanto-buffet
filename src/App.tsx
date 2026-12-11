import { useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_SIMULATION,
  EventType,
  INITIAL_OCCUPIED_DATES,
  LOCATIONS,
  LocationOption,
  MENUS,
  MenuId,
  MenuPackage,
  SimulationState,
  getLocationById,
  getMenuById,
} from './data/encanto';
import { AiSuggestion, fetchBootstrapData } from './services/api';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { GallerySection } from './components/GallerySection';
import { MenusSection } from './components/MenusSection';
import { SimulatorSection } from './components/SimulatorSection';
import { MobileStickyBar } from './components/MobileStickyBar';
import { IncludesSection } from './components/IncludesSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { MenuDetailModal } from './components/MenuDetailModal';
import { ReservationModal } from './components/ReservationModal';
import { PrintableQuote } from './components/PrintableQuote';
import { AiAssistant } from './components/AiAssistant';

export function App() {
  const [menus, setMenus] = useState<MenuPackage[]>(MENUS);
  const [locations, setLocations] = useState<LocationOption[]>(LOCATIONS);
  const [blockedDatesList, setBlockedDatesList] = useState<string[]>(INITIAL_OCCUPIED_DATES);

  const [simulation, setSimulation] = useState<SimulationState>(DEFAULT_SIMULATION);
  const [activeMenuModalId, setActiveMenuModalId] = useState<MenuId | null>(null);
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [calendarOpenTrigger, setCalendarOpenTrigger] = useState(0);

  useEffect(() => {
    let active = true;
    void fetchBootstrapData().then((data) => {
      if (!active) return;
      setMenus(data.menus);
      setLocations(data.locations);
      setBlockedDatesList(data.blockedDates);
    });
    return () => {
      active = false;
    };
  }, []);

  const blockedDates = useMemo(() => new Set(blockedDatesList), [blockedDatesList]);
  const selectedMenu = useMemo(
    () => getMenuById(simulation.menuId, menus),
    [simulation.menuId, menus]
  );
  const selectedLocation = useMemo(
    () => getLocationById(simulation.locationId, locations),
    [simulation.locationId, locations]
  );
  const modalMenu = useMemo(
    () => (activeMenuModalId ? getMenuById(activeMenuModalId, menus) : null),
    [activeMenuModalId, menus]
  );

  const scrollToSection = (id: string, openCalendar = false) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (openCalendar) {
      window.setTimeout(() => setCalendarOpenTrigger((n) => n + 1), 350);
    }
  };

  const handleSelectMenuFromCard = (menuId: MenuId) => {
    setSimulation((prev) => ({ ...prev, menuId }));
    scrollToSection('simulador');
  };

  const handleSelectMenuFromModal = (menu: MenuPackage) => {
    setSimulation((prev) => ({ ...prev, menuId: menu.id }));
    setActiveMenuModalId(null);
    scrollToSection('simulador');
  };

  const handleToggleEventType = (eventType: EventType) => {
    setSimulation((prev) => ({
      ...prev,
      eventType: prev.eventType === eventType ? null : eventType,
    }));
  };

  const handleApplyAiSuggestion = (suggestion: AiSuggestion) => {
    setSimulation((prev) => ({
      ...prev,
      menuId: suggestion.menuId ?? prev.menuId,
      guests: suggestion.guests ?? prev.guests,
      locationId: suggestion.locationId ?? prev.locationId,
      date: suggestion.date ?? prev.date,
      eventType:
        suggestion.eventType !== undefined ? suggestion.eventType : prev.eventType,
    }));
    scrollToSection('simulador');
  };

  const handleReservationSuccess = (bookedDate: string) => {
    setBlockedDatesList((prev) => (prev.includes(bookedDate) ? prev : [...prev, bookedDate]));
  };

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <>
      <Navbar onNavigateToSimulator={(openCal) => scrollToSection('simulador', openCal)} />

      <main>
        <Hero
          menu={selectedMenu}
          location={selectedLocation}
          state={simulation}
          onConfigureClick={() => scrollToSection('simulador')}
          onMenusClick={() => scrollToSection('cardapios')}
        />

        <HowItWorks />

        <GallerySection />

        <MenusSection
          menus={menus}
          selectedMenuId={simulation.menuId}
          onSelectMenu={handleSelectMenuFromCard}
          onOpenMenuDetails={(menuId) => setActiveMenuModalId(menuId)}
        />

        <SimulatorSection
          menus={menus}
          locations={locations}
          selectedMenu={selectedMenu}
          selectedLocation={selectedLocation}
          blockedDates={blockedDates}
          state={simulation}
          calendarOpenTrigger={calendarOpenTrigger}
          onChangeMenu={(menuId) => setSimulation((prev) => ({ ...prev, menuId }))}
          onChangeGuests={(guests) => setSimulation((prev) => ({ ...prev, guests }))}
          onChangeDate={(date) => setSimulation((prev) => ({ ...prev, date }))}
          onChangeLocation={(locationId) => setSimulation((prev) => ({ ...prev, locationId }))}
          onToggleEventType={handleToggleEventType}
          onReserve={() => setIsReservationOpen(true)}
          onPrintPdf={handlePrintPdf}
          onOpenAiAssistant={() => setIsAiOpen(true)}
        />

        <IncludesSection />

        <FaqSection />

        <FinalCtaAndFooter onConfigureClick={() => scrollToSection('simulador')} />
      </main>

      <MobileStickyBar
        menu={selectedMenu}
        location={selectedLocation}
        state={simulation}
        onOpenAiAssistant={() => setIsAiOpen(true)}
      />

      <AiAssistant
        isOpen={isAiOpen}
        currentState={simulation}
        onOpenChange={setIsAiOpen}
        onApplySuggestion={handleApplyAiSuggestion}
      />

      <MenuDetailModal
        menu={modalMenu}
        onClose={() => setActiveMenuModalId(null)}
        onSelectAndConfigure={handleSelectMenuFromModal}
      />

      <ReservationModal
        isOpen={isReservationOpen}
        state={simulation}
        menu={selectedMenu}
        location={selectedLocation}
        blockedDates={blockedDates}
        onClose={() => setIsReservationOpen(false)}
        onPrintPdf={handlePrintPdf}
        onReservationSuccess={handleReservationSuccess}
      />

      <PrintableQuote state={simulation} menu={selectedMenu} location={selectedLocation} />
    </>
  );
}

export default App;
