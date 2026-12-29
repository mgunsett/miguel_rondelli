import { Routes, Route } from 'react-router-dom'
import { Box } from '@chakra-ui/react'
import Navbar from './components/UI/Navbar'
import Footer from './components/UI/Footer'
import { Hero } from './sections/Hero/Hero'
import { PhilosophySection } from './sections/Philosophy/PhilosophySection'
import { CareerSection } from './sections/Career/CareerSection'
import { HonorsSection } from './sections/Honors/HonorsSection'
import { ManagementSection } from './sections/Management/ManagementSection'
import { StaffSection } from './sections/Staff/StaffSection'
import { PressSection } from './sections/Press/PressSection'
import { GallerySection } from './sections/Gallery/GallerySection'
import { ContactSection } from './sections/Contact/ContactSection'
import { CareerProvider } from './hooks/useCareer'
import AdminPage from './pages/AdminPage'

function Landing() {
  return (
    <Box as="main" bg="brand.negro" overflowX="hidden">
      <Navbar />
      <Hero />
      <Box position="relative" zIndex={1}>
        <PhilosophySection />
        <CareerSection />
        <HonorsSection />
        <ManagementSection />
        <StaffSection />
        <PressSection />
        <GallerySection />
        <ContactSection />
        <Footer />
      </Box>
    </Box>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/"      element={<CareerProvider><Landing /></CareerProvider>} />
      <Route path="/admin" element={<AdminPage />} />
    </Routes>
  )
}
