import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Manifesto() {
    const containerRef = useRef<HTMLElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            if (!textRef.current || !containerRef.current) return;

            const words = textRef.current.querySelectorAll('.word');

            gsap.fromTo(words,
                { opacity: 0.1 },
                {
                    opacity: 1,
                    stagger: 0.1,
                    ease: "none",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 70%",
                        end: "bottom 70%",
                        scrub: 1, // Smooth scrubbing
                    }
                }
            );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    const text = "Wir glauben nicht an Geheimrezepte. Wir glauben an radikale Transparenz. Keine versteckten Gebühren. Keine motivierenden Zitate. Nur die brutale Wahrheit über Geld, Märkte und deine Zukunft. Willkommen bei No Bulls*it Finance.";
    const words = text.split(' ');

    return (
        <section
            id="philosophie"
            ref={containerRef}
            className="w-full min-h-screen bg-onyx text-moss px-8 py-32 flex items-center justify-center cursor-default"
        >
            <div className="max-w-[1400px] mx-auto">
                <h2
                    ref={textRef}
                    className="text-4xl md:text-6xl lg:text-8xl font-sans font-extrabold leading-[1.1] tracking-tighter"
                >
                    {words.map((word, i) => (
                        <span key={i} className="word inline-block mr-[0.25em] will-change-opacity">
                            {word}
                        </span>
                    ))}
                </h2>
            </div>
        </section>
    );
}
