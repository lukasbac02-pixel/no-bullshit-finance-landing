

import { useEffect, useState, useRef } from 'react';
import { Play, Square } from 'lucide-react';

export default function EpisodeArchive() {
    const [episodes, setEpisodes] = useState<any[]>([]);

    useEffect(() => {
        async function loadFeed() {
            try {
                const response = await fetch('https://anchor.fm/s/1067649ac/podcast/rss');
                const text = await response.text();
                const doc = new DOMParser().parseFromString(text, 'text/xml');
                const items = Array.from(doc.querySelectorAll('item'));

                const parsedData = items.map((item, index) => {
                    const title = item.querySelector('title')?.textContent || 'Kein Titel';
                    const pubDate = item.querySelector('pubDate')?.textContent || '';

                    let duration = item.getElementsByTagNameNS('*', 'duration')[0]?.textContent ||
                        item.querySelector('duration')?.textContent || '00:00';

                    const dateObj = pubDate ? new Date(pubDate) : new Date();
                    const dateStr = dateObj.toLocaleDateString('de-CH', {
                        day: '2-digit', month: '2-digit', year: '2-digit'
                    });

                    let formattedDuration = duration;
                    if (!duration.includes(':')) {
                        const totalSeconds = parseInt(duration, 10);
                        if (!isNaN(totalSeconds)) {
                            formattedDuration = `${Math.floor(totalSeconds / 60)}min`;
                        }
                    } else {
                        const parts = duration.split(':');
                        if (parts.length === 3) {
                            formattedDuration = `${parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10)}min`;
                        } else if (parts.length === 2) {
                            formattedDuration = `${parseInt(parts[0], 10)}min`;
                        }
                    }

                    const link = item.querySelector('link')?.textContent || '';
                    let enclosureUrl = item.querySelector('enclosure')?.getAttribute('url') || '';

                    return {
                        id: items.length - index,
                        title,
                        duration: formattedDuration,
                        date: dateStr,
                        link,
                        enclosureUrl
                    };
                });

                setEpisodes(parsedData);
            } catch (e) {
                console.error("RSS fetch error:", e);
            }
        }

        loadFeed();
    }, []);

    return (
        <section id="episoden" className="w-full bg-snow px-8 py-32">
            <div className="max-w-[1600px] mx-auto">
                <h2 className="text-4xl md:text-5xl border-b border-onyx/20 pb-8 mb-16 font-sans font-extrabold tracking-tighter text-onyx">
                    EPISODEN ARCHIV
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-24">
                    {episodes.map(ep => (
                        <EpisodeCard key={ep.id} episode={ep} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function EpisodeCard({ episode }: { episode: any }) {
    const numStr = episode.id.toString().padStart(2, '0');
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement>(null);

    const togglePreview = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const handleTimeUpdate = () => {
        if (audioRef.current && audioRef.current.currentTime >= 30) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
            setIsPlaying(false);
        }
    };

    return (
        <a
            href={episode.link}
            target="_blank"
            rel="noopener noreferrer"
            className="relative w-full group cursor-none block border-t-2 border-transparent pt-8 hover:border-onyx transition-colors duration-500"
            data-cursor="play"
        >
            <div className="absolute -top-10 right-0 text-[180px] lg:text-[240px] leading-none font-sans font-black text-onyx opacity-[0.03] pointer-events-none select-none -z-10 group-hover:text-moss group-hover:opacity-20 transition-all duration-700 transform group-hover:-translate-y-4">
                {numStr}
            </div>

            <div className="flex flex-col h-full justify-between gap-12">
                <h3 className="text-3xl lg:text-5xl font-sans font-extrabold leading-[1.1] tracking-tighter text-onyx pr-12 lg:pr-24 group-hover:text-moss transition-colors duration-300">
                    {episode.title}
                </h3>

                <div className="flex flex-wrap items-center gap-6 font-mono text-xs uppercase text-onyx/60 tracking-widest font-medium">
                    <div>Dauer: {episode.duration}</div>
                    <div>Datum: {episode.date}</div>

                    <div className="flex items-center gap-3 ml-auto z-10">
                        <button
                            onClick={togglePreview}
                            className="flex items-center gap-2 px-3 py-1.5 border border-onyx/20 rounded-none hover:bg-onyx hover:text-snow transition-colors uppercase font-bold text-[10px] tracking-widest"
                            title="30s Preview abspielen"
                        >
                            {isPlaying ? <Square size={10} fill="currentColor" /> : <Play size={10} fill="currentColor" />}
                            {isPlaying ? 'STOP' : '30s PREVIEW'}
                        </button>
                        {episode.enclosureUrl && (
                            <audio
                                ref={audioRef}
                                src={episode.enclosureUrl}
                                onTimeUpdate={handleTimeUpdate}
                                onEnded={() => setIsPlaying(false)}
                            />
                        )}
                    </div>
                </div>
            </div>
        </a>
    );
}
