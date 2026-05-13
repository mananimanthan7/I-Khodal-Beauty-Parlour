import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar } from 'react-icons/fa';

const testimonials = [
    {
        id: 1,
        name: "Riya Panchal",
        message: "Absolutely the best Mackup & Hair styling I've ever had! The staff is so professional and the ambiance is relaxing.",
        service: "Full Mackup & Hair styling"
    },
    {
        id: 2,
        name: "Priya Patel",
        message: "I got my bridal makeup done here and it was flawless. They made me feel like a queen on my big day. Highly recommended!",
        service: "Bridal Makeup"
    },
    {
        id: 3,
        name: "Khushi Saipariya",
        message: "I got my facial done here and it was flawless. The products they use are top notch.",
        service: "Facial"
    },
    {
        id: 4,
        name: "Janvi Khunt",
        message: "Love their Bridal Makeup services.The products they use are top notch.",
        service: "Bridal Makeup"
    }
];

const TestimonialSlider = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000); // Auto-slide every 5 seconds
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="py-24 bg-brand-nude/10 overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-brand-dark mb-4">Client Love</h2>
                    <p className="text-gray-500">See what our beautiful clients have to say about us.</p>
                </div>

                <div className="relative max-w-4xl mx-auto h-[300px] flex items-center justify-center">
                    <AnimatePresence mode='wait'>
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, x: 100 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -100 }}
                            transition={{ duration: 0.8, ease: "easeInOut" }}
                            className="bg-white p-10 rounded-3xl shadow-xl text-center border border-brand-nude/20 absolute w-full md:w-2/3"
                        >
                            <div className="flex justify-center gap-1 mb-6 text-brand-gold">
                                {[...Array(5)].map((_, i) => (
                                    <FaStar key={i} />
                                ))}
                            </div>
                            <p className="text-gray-600 text-lg italic mb-8 relative z-10 leading-relaxed">
                                "{testimonials[currentIndex].message}"
                            </p>
                            <div>
                                <h4 className="font-bold text-brand-dark text-xl">{testimonials[currentIndex].name}</h4>
                                <p className="text-sm text-brand-gold font-medium uppercase tracking-wider mt-1">{testimonials[currentIndex].service}</p>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Dots */}
                <div className="flex justify-center gap-3 mt-8">
                    {testimonials.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setCurrentIndex(idx)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${idx === currentIndex ? "bg-brand-gold w-8" : "bg-gray-300"
                                }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestimonialSlider;
