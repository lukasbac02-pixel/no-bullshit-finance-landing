import { useRef } from 'react';
import gsap from 'gsap';

export default function Navbar() {
    const btnRef = useRef<HTMLButtonElement>(null);

    const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
        const btn = btnRef.current;
        if (!btn) return;
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(btn, {
            x: x * 0.3,
            y: y * 0.3,
            duration: 0.4,
            ease: 'power3.out'
        });
    };

    const handleMouseLeave = () => {
        gsap.to(btnRef.current, {
            x: 0,
            y: 0,
            duration: 0.7,
            ease: 'elastic.out(1, 0.3)'
        });
    };

    return (
        <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-6">
            <a href="https://www.innovorsorge.ch" target="_blank" rel="noopener noreferrer" className="block focus:outline-none">
                <img src="/logo.png" alt="innovorsorge" className="h-8 md:h-10 object-contain" />
            </a>

            <div className="hidden md:flex gap-12 font-mono text-xs uppercase tracking-widest text-onyx">
                <a href="#episoden" className="hover:text-moss transition-colors duration-300">Episoden</a>
                <a href="#philosophie" className="hover:text-moss transition-colors duration-300">Philosophie</a>
                <a href="https://www.innovorsorge.ch" target="_blank" rel="noopener noreferrer" className="hover:text-moss transition-colors duration-300">Kontakt</a>
            </div>

            <button
                ref={btnRef}
                onClick={() => window.open('https://open.spotify.com/show/2kv4D5e7fnyabBn2xBxrNk?si=84b2dc1be2504658', '_blank')}
                onMouseMove={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="bg-moss text-onyx font-sans font-bold px-8 py-3 rounded-none relative overflow-hidden group border border-transparent hover:border-onyx transition-colors"
            >
                <div className="absolute inset-0 bg-transparent transform -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]" />
                <span className="relative z-10 text-sm tracking-wider">Listen Now</span>
            </button>
        </nav>
    );
}
