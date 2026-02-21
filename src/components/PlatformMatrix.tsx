import { useRef } from 'react';
import gsap from 'gsap';
import { Youtube, Podcast, Radio } from 'lucide-react';

const platforms = [
    { name: 'Spotify', icon: Radio, url: 'https://open.spotify.com/show/2kv4D5e7fnyabBn2xBxrNk?si=84b2dc1be2504658' },
    { name: 'Apple Podcasts', icon: Podcast, url: 'https://podcasts.apple.com/gb/podcast/no-bulls-it-finance-der-unabh%C3%A4ngige-finanzpodcast/id1870474150' },
    { name: 'YouTube', icon: Youtube, url: 'https://youtube.com/@innovorsorge?si=BRZYPheRjJ2CVV-u' }
];

export default function PlatformMatrix() {
    return (
        <section className="w-full bg-snow px-8 py-24 border-t border-onyx/10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[1600px] mx-auto">
                {platforms.map((p) => (
                    <MagneticTile key={p.name} platform={p} />
                ))}
            </div>
        </section>
    );
}

function MagneticTile({ platform }: { platform: any }) {
    const tileRef = useRef<HTMLAnchorElement>(null);
    const iconRef = useRef<HTMLDivElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
        const tile = tileRef.current;
        if (!tile) return;

        const rect = tile.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const distanceX = x - centerX;
        const distanceY = y - centerY;

        if (iconRef.current) {
            gsap.to(iconRef.current, {
                x: distanceX * 0.5,
                y: distanceY * 0.5,
                duration: 0.4,
                ease: 'power3.out'
            });
        }
    };

    const handleMouseLeaveContainer = () => {
        if (iconRef.current) {
            gsap.to(iconRef.current, {
                x: 0,
                y: 0,
                duration: 0.7,
                ease: 'elastic.out(1, 0.3)'
            });
        }

        if (bgRef.current) {
            gsap.to(bgRef.current, {
                y: '100%',
                duration: 0.4,
                ease: 'power3.inOut'
            });
        }
    };

    const handleMouseEnter = () => {
        if (bgRef.current) {
            gsap.set(bgRef.current, { y: '100%' });
            gsap.to(bgRef.current, {
                y: '0%',
                duration: 0.4,
                ease: 'power3.out'
            });
        }
    };

    const Icon = platform.icon;

    return (
        <a
            href={platform.url}
            ref={tileRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeaveContainer}
            className="relative aspect-square border border-onyx/20 overflow-hidden group flex flex-col items-center justify-center cursor-none transition-colors hover:border-onyx"
            data-cursor="play"
        >
            <div
                ref={bgRef}
                className="absolute inset-0 bg-moss will-change-transform"
                style={{ transform: 'translateY(100%)' }}
            />

            <div
                ref={iconRef}
                className="relative z-10 pointer-events-none text-onyx"
            >
                <Icon size={80} strokeWidth={1} />
            </div>

            <div className="absolute bottom-8 left-8 text-onyx font-sans font-bold text-lg md:text-2xl uppercase tracking-tighter z-10 pointer-events-none">
                {platform.name}
            </div>
        </a>
    );
}
