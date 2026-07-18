import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Features } from './sections/Features';
import { Gallery } from './sections/Gallery';
import { Locations } from './sections/Locations';
import { Footer } from './sections/Footer';

function App() {
  return (
    <main className="bg-forest min-h-screen">
      <Hero />
      <About />
      <Features />
      <Gallery />
      <Locations />
      <Footer />
    </main>
  );
}

export default App;
