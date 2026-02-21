import { useEffect, useRef } from 'react';

export default function Hero() {
    const lineRef = useRef<SVGPathElement>(null);

    useEffect(() => {
        let time = 0;
        const animateWave = () => {
            time += 0.05;
            const width = document.documentElement.clientWidth || window.innerWidth;
            const height = 50;
            const amplitude = 15;
            const frequency = 0.01;

            let path = `M 0 ${height / 2}`;
            for (let x = 0; x <= width; x += 10) {
                const y = height / 2 + Math.sin(x * frequency + time) * amplitude;
                path += ` L ${x} ${y}`;
            }

            if (lineRef.current) {
                lineRef.current.setAttribute('d', path);
            }
            requestAnimationFrame(animateWave);
        };

        const animation = requestAnimationFrame(animateWave);
        return () => cancelAnimationFrame(animation);
    }, []);

    return (
        <section className="relative w-full h-[100dvh] grid grid-cols-12 px-8 pt-32 pb-8 bg-snow">
            <div className="hidden md:flex col-span-12 md:col-span-4 lg:col-span-5 flex-col justify-end pb-24">
                {/* Left side empty whitespace */}
            </div>

            <div className="col-span-12 md:col-span-8 lg:col-span-7 flex flex-col justify-center md:justify-end pb-24 z-10">
                <h1 className="text-7xl md:text-8xl lg:text-[140px] font-sans font-extrabold leading-[0.85] tracking-tighter text-onyx mb-2 md:mb-4 ml-[-8px]">
                    Kein Bullshit.
                </h1>
                <h1 className="text-7xl md:text-8xl lg:text-[140px] font-sans font-extrabold leading-[0.85] tracking-tighter text-moss ml-[-8px]">
                    Nur Finanzen.
                </h1>
            </div>

            <div className="absolute bottom-10 left-0 w-full h-[50px] overflow-hidden opacity-30 pointer-events-none">
                <svg width="100%" height="100%" preserveAspectRatio="none">
                    <path
                        ref={lineRef}
                        fill="none"
                        stroke="#373A38"
                        strokeWidth="1.5"
                    />
                </svg>
            </div>
        </section>
    );
}
