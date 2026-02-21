import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PlatformMatrix from './components/PlatformMatrix';
import EpisodeArchive from './components/EpisodeArchive';
import Manifesto from './components/Manifesto';

function App() {
  return (
    <>
      <Cursor />
      <Navbar />
      <main className="w-full overflow-hidden bg-snow text-onyx selection:bg-moss selection:text-onyx min-h-screen font-sans">
        <Hero />
        <PlatformMatrix />
        <EpisodeArchive />
        <Manifesto />
      </main>

      <footer className="w-full bg-onyx text-snow/50 py-12 px-8 flex justify-between items-center font-mono text-xs uppercase tracking-widest border-t border-snow/10">
        <div>© 2026 innovorsorge</div>
        <div>Kein Bullshit.</div>
      </footer>
    </>
  );
}

export default App;
