import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Production from './pages/Production';
import Contact from './pages/Contact';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/par-mums" element={<AboutUs />} />
        <Route path="/produkcija" element={<Production />} />
        <Route path="/produkcija/:category" element={<Production />} />
        <Route path="/kontakti" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  );
}
