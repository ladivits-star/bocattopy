import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Menu from '@/components/Menu';
import Info from '@/components/Info';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';

function App() {
  return (
    <div id="top" className="min-h-screen">
      <Navbar />
      <Hero />
      <Menu />
      <Info />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default App;
