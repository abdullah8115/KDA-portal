import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function AceternityCarousel() {
    const navigate = useNavigate();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    const projects = [
        { category: "Infrastructure", title: "Karimabad Underpass", src: "https://images.unsplash.com/photo-1545645558-854cb03a7465?q=80&w=800&auto=format&fit=crop" },
        { category: "Development", title: "Surjani Industrial Zone", src: "https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?q=80&w=800&auto=format&fit=crop" },
        { category: "Beautification", title: "Shahra-e-Faisal Upgrade", src: "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=800&auto=format&fit=crop" },
        { category: "Housing", title: "Peoples Sky View", src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop" },
        { category: "Recreation", title: "Marine Walk Clifton", src: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop" },
    ];

    const handleNext = () => setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
    const handlePrev = () => setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));

    useEffect(() => {
        if (isHovered) return;
        const timer = setInterval(handleNext, 5000);
        return () => clearInterval(timer);
    }, [isHovered]);

    const getVisibleCards = () => {
        const visible = [];
        for (let i = 0; i < 3; i++) {
            const index = (currentIndex + i) % projects.length;
            visible.push({ ...projects[index], internalKey: `${projects[index].title}-${index}` });
        }
        return visible;
    };

    return (
        <div
            className="relative w-full py-12 select-none"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Navigation Buttons */}
            <div className="absolute top-1/2 -translate-y-1/2 left-4 z-50">
                <button onClick={handlePrev} className="p-3 rounded-full bg-black/20 backdrop-blur-md border border-white/20 text-white hover:bg-black/40 transition-all shadow-xl active:scale-95">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" /></svg>
                </button>
            </div>

            <div className="absolute top-1/2 -translate-y-1/2 right-4 z-50">
                <button onClick={handleNext} className="p-3 rounded-full bg-black/20 backdrop-blur-md border border-white/20 text-white hover:bg-black/40 transition-all shadow-xl active:scale-95">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" /></svg>
                </button>
            </div>

            {/* Main Carousel Container */}
            <div className="flex justify-center items-center gap-6 px-4 min-h-[500px] overflow-hidden relative">
                <AnimatePresence mode="popLayout" initial={false}>
                    {getVisibleCards().map((project, index) => {
                        const isCenter = index === 1;

                        return (
                            <motion.div
                                key={project.internalKey}
                                layout // Smoothly transitions the Tailwind width/height changes
                                initial={{ opacity: 0, x: 100 }}
                                animate={{
                                    opacity: isCenter ? 1 : 0.4,
                                    filter: isCenter ? "blur(0px)" : "blur(2px)", // Moved blur to Framer
                                    x: 0,
                                    zIndex: isCenter ? 20 : 10
                                    // Removed `scale` because `layout` already handles the dimension sizing
                                }}
                                exit={{ opacity: 0, x: -100 }}
                                transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
                                onClick={() => navigate('/projects')}
                                // Removed CSS transition classes and moved opacity/blur to the animate prop
                                className={`relative rounded-3xl overflow-hidden cursor-pointer shadow-xl group flex-shrink-0 
        ${isCenter ? 'w-[300px] md:w-[420px] h-[480px]' : 'w-[200px] md:w-[320px] h-[400px]'}`}
                            >
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                    style={{ backgroundImage: `url(${project.src})` }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                                <div className="absolute bottom-0 left-0 p-8 w-full">
                                    <p className="text-teal-400 font-bold text-xs tracking-widest uppercase mb-2">{project.category}</p>
                                    <h3 className="text-white text-2xl font-bold leading-tight">{project.title}</h3>
                                    {isCenter && (
                                        <p className="text-white/60 text-xs mt-4 group-hover:text-white transition-colors">
                                            Explore details →
                                        </p>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>

            {/* Progress Indicators */}
            <div className="flex justify-center gap-3 mt-8">
                {projects.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`h-1.5 rounded-full transition-all duration-500 ${idx === currentIndex ? 'w-12 bg-teal-600' : 'w-3 bg-slate-300 hover:bg-slate-400'}`}
                    />
                ))}
            </div>
        </div>
    );
}