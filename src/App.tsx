import { useCallback, useState } from 'react'
import { AboutSection } from './components/AboutSection'
import { AdminModal, type AdminTab } from './components/AdminModal'
import { AdvantagesSection } from './components/AdvantagesSection'
import { BookingSection } from './components/BookingSection'
import { ContactsSection } from './components/ContactsSection'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { MobileCallBar } from './components/MobileCallBar'
import { PortfolioSection } from './components/PortfolioSection'
import { ServicesSection } from './components/ServicesSection'
import { useSiteStore } from './store/useSiteStore'

export function App() {
  const store = useSiteStore()
  const [selectedService, setSelectedService] = useState('')
  const [adminOpen, setAdminOpen] = useState(false)
  const [adminTab, setAdminTab] = useState<AdminTab>('portfolio')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const scrollToBooking = useCallback((serviceTitle?: string) => {
    if (serviceTitle) {
      setSelectedService(serviceTitle)
    }
    const target = document.getElementById('booking')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  const openAdmin = useCallback((tab: AdminTab = 'portfolio') => {
    setAdminTab(tab)
    setAdminOpen(true)
  }, [])

  return (
    <div className="min-h-screen overflow-x-clip bg-[#101114] text-white">
      <Header
        onOpenAdmin={() => openAdmin('portfolio')}
        onSelectBooking={() => scrollToBooking()}
        onMobileMenuChange={setMobileMenuOpen}
      />

      <main>
        <HeroSection
          onBookClick={() => scrollToBooking()}
          onEvacuatorClick={() => scrollToBooking('Эвакуация автомобилей')}
        />

        <ServicesSection
          services={store.services}
          onSelectService={(title) => scrollToBooking(title)}
        />

        <AdvantagesSection />

        <PortfolioSection
          items={store.portfolio}
          onOpenAdminPortfolio={() => openAdmin('portfolio')}
        />

        <AboutSection onBookClick={() => scrollToBooking()} />

        <BookingSection
          services={store.services}
          preselectedService={selectedService}
          integrations={store.integrations}
          onRecordBooking={store.addBookingRecord}
          onOpenAdminIntegrations={() => openAdmin('integrations')}
        />

        <ContactsSection />
      </main>

      <Footer
        services={store.services}
        onSelectService={(title) => scrollToBooking(title)}
        onOpenAdmin={() => openAdmin('services')}
      />

      <MobileCallBar
        hidden={mobileMenuOpen || adminOpen}
        onBookClick={() => scrollToBooking()}
      />

      <AdminModal
        open={adminOpen}
        initialTab={adminTab}
        onClose={() => setAdminOpen(false)}
        services={store.services}
        portfolio={store.portfolio}
        integrations={store.integrations}
        bookings={store.bookings}
        onAddService={store.addService}
        onUpdateService={store.updateService}
        onDeleteService={store.deleteService}
        onResetServices={store.resetServices}
        onAddPortfolio={store.addPortfolioItem}
        onUpdatePortfolio={store.updatePortfolioItem}
        onDeletePortfolio={store.deletePortfolioItem}
        onResetPortfolio={store.resetPortfolio}
        onUpdateIntegrations={store.updateIntegrations}
        onClearBookings={store.clearBookings}
      />
    </div>
  )
}

export default App
