import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gal1 from '../assets/images/gal1.jpg';
import gal2 from '../assets/images/gal2.avif';
import gal3 from '../assets/images/gal3.avif';
import gal4 from '../assets/images/gal4.avif';
import gal5 from '../assets/images/gal5.jpg';
import gal6 from '../assets/images/gal6.avif';

const images = [
    gal1,
    gal2,
    gal3,
    gal4,
    gal5,
    gal6,
];

const Gallery = () => {
    const [selectedId, setSelectedId] = useState(null);

    return (
        <section id="gallery" className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h4 className="text-secondary font-bold text-lg uppercase tracking-wider mb-2">Our Work</h4>
                    <h2 className="text-4xl font-bold text-gray-900 font-sans">Gallery</h2>
                    <div className="w-24 h-1 bg-accent mx-auto mt-4 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {images.map((img, idx) => (
                        <motion.div
                            layoutId={`img-${idx}`}
                            key={idx}
                            onClick={() => setSelectedId(idx)}
                            className="cursor-pointer overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-shadow relative group h-96"
                        >
                            <img src={img} alt="Gallery" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <span className="text-white font-bold text-lg tracking-widest uppercase">View</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <AnimatePresence>
                    {selectedId !== null && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
                            onClick={() => setSelectedId(null)}
                        >
                            <motion.div
                                layoutId={`img-${selectedId}`}
                                className="relative max-w-4xl max-h-[90vh] rounded-lg overflow-hidden"
                                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking image
                            >
                                <img src={images[selectedId]} alt="Full view" className="w-full h-full object-contain" />
                                <button
                                    onClick={() => setSelectedId(null)}
                                    className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 backdrop-blur-sm"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                                </button>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default Gallery;
