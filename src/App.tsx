import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Menu from '@/components/Menu';
import Info from '@/components/Info';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import Carrito from '@/components/Carrito';
import { ProveedorCarrito } from '@/data/carrito';

function App() {
  return (
    <ProveedorCarrito>
      <div id="top" className="min-h-screen">
        <Navbar />
        <Hero />
        <Menu />
        <Info />
        <Footer />
        <WhatsAppFloat />
        <Carrito />
      </div>
    </ProveedorCarrito>
  );
}

export default App;
