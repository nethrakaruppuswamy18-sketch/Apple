import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Section from "./components/Section";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col" id="app-root">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section - MacBook Air */}
        <Hero 
          title="MacBook Air"
          subtitle="Lean. Mean. M3 machine."
          backgroundImage="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=2000&auto=format&fit=crop"
        />

        {/* Major Product Section - iPhone 15 Pro */}
        <Hero 
          title="iPhone 15 Pro"
          subtitle="Titanium. So strong. So light. So Pro."
          backgroundImage="https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=2000&auto=format&fit=crop"
        />

        {/* Minimal Grid - The actual hardware */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-3 bg-white" id="product-grid">
          <Section 
            title="Watch Series 9"
            description="Smarter. Brighter. Mightier."
            image="https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=1000&auto=format&fit=crop"
          />
          <Section 
            title="AirPods Pro"
            description="Adaptive Audio. Now playing."
            image="https://images.unsplash.com/photo-1606741965326-cb990ae01bb2?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
