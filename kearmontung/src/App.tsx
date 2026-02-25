import { Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import ProjectPreview from './components/ProjectPreview';
import Package from './components/Package';
import FAQ from './components/FAQ';
import Testimoni from './components/Testimoni';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import PortfolioPage from './pages/PortfolioPage';

function LandingPage() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <ProjectPreview />
      <Package />
      <FAQ />
      <Testimoni />
    </>
  );
}

function App() {
  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
      </Routes>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default App;
