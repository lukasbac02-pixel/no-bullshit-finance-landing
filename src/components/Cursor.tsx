import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Play } from 'lucide-react';

export default function Cursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const playIconRef = useRef<HTMLDivElement>(null);
    const [isHoveringPlay, setIsHoveringPlay] = useState(false);

    useEffect(() => {
        document.body.classList.add('custom-cursor-enabled');

        let ctx = gsap.context(() => {
            gsap.set(cursorRef.current, { xPercent: -50, yPercent: -50 });

            const onMouseMove = (e: MouseEvent) => {
                gsap.to(cursorRef.current, {
                    x: e.clientX,
                    y: e.clientY,
                    duration: 0.15,
                    ease: 'power2.out'
                });
            };

            const updateHoverState = (e: MouseEvent) => {
                const target = e.target as HTMLElement;
                const isHoverable = target.closest('[data-cursor="play"]');
                setIsHoveringPlay(!!isHoverable);
            };

            window.addEventListener('mousemove', onMouseMove);
            window.addEventListener('mouseover', updateHoverState);

            return () => {
                window.removeEventListener('mousemove', onMouseMove);
                window.removeEventListener('mouseover', updateHoverState);
            };
        });

        return () => {
            ctx.revert();
            document.body.classList.remove('custom-cursor-enabled');
        };
    }, []);

    useEffect(() => {
        if (isHoveringPlay) {
            gsap.to(cursorRef.current, { scale: 4, backgroundColor: '#373A38', duration: 0.3, ease: 'power2.out' });
            gsap.to(playIconRef.current, { opacity: 1, scale: 1, duration: 0.3, delay: 0.1 });
        } else {
            gsap.to(cursorRef.current, { scale: 1, backgroundColor: '#373A38', duration: 0.3, ease: 'power2.out' });
            gsap.to(playIconRef.current, { opacity: 0, scale: 0.5, duration: 0.2 });
        }
    }, [isHoveringPlay]);

    return (
        <div
            ref={cursorRef}
            className="fixed top-0 left-0 w-3 h-3 rounded-full bg-onyx pointer-events-none z-[100] flex items-center justify-center mix-blend-difference"
            style={{ willChange: 'transform' }}
        >
            <div ref={playIconRef} className="opacity-0 scale-50 text-moss pointer-events-none">
                <Play size={10} fill="currentColor" strokeWidth={0} />
            </div>
        </div>
    );
}
