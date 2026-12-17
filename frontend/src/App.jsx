import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import TestDriveModal from './components/TestDriveModal';
import HomePage from './pages/HomePage';
import CarsCatalogPage from './pages/CarsCatalogPage';
import CarDetailsPage from './pages/CarDetailsPage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import AdminPage from './pages/AdminPage';

export default function App() {
  const [testDriveState, setTestDriveState] = useState({ open: false, car: null });

  const openTestDrive = (car = null) => setTestDriveState({ open: true, car });
  const closeTestDrive = () => setTestDriveState({ open: false, car: null });

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#09090B] text-white">
        <Navbar onOpenTestDrive={openTestDrive} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onOpenTestDrive={openTestDrive} />} />
            <Route path="/cars/:category" element={<CarsCatalogPage onOpenTestDrive={openTestDrive} />} />
            <Route path="/car/:id" element={<CarDetailsPage onOpenTestDrive={openTestDrive} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage onOpenTestDrive={openTestDrive} />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<HomePage onOpenTestDrive={openTestDrive} />} />
          </Routes>
        </main>
        <Footer />
        <TestDriveModal
          isOpen={testDriveState.open}
          selectedCar={testDriveState.car}
          onClose={closeTestDrive}
        />
      </div>
    </BrowserRouter>
  );
}
