import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import homePg from '../assets/images/home pg.jpg';
import DotField from './DotField';

const Hero = () => {
    return (
        <section className="relative w-full min-h-screen bg-brand-offwhite flex items-center justify-center overflow-hidden pt-28 md:pt-0 pb-10 md:pb-0">
            {/* DotField Background */}
            <div style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }}>
                <DotField
                    dotRadius={2}
                    dotSpacing={14}
                    bulgeStrength={67}
                    glowRadius={0}
                    sparkle={true}
                    waveAmplitude={0}
                    gradientFrom="rgba(139, 0, 0, 0.55)"
                    gradientTo="rgba(180, 20, 20, 0.30)"
                    glowColor="transparent"
                />
            </div>
            {/* Background Effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Soft Gradient Mesh */}
                <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-brand-blush/30 rounded-full blur-[100px] animate-pulse-slow"></div>
                <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] bg-brand-gold/10 rounded-full blur-[100px] animate-pulse-slow animation-delay-2000"></div>

                {/* Floating Abstract Shapes */}
                <motion.div
                    animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-20 right-20 w-32 h-32 border border-brand-gold/20 rounded-full hidden md:block"
                ></motion.div>
                <motion.div
                    animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }}
                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-40 left-10 w-24 h-24 border border-brand-dark/5 rounded-full hidden md:block"
                ></motion.div>
            </div>

            <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12 ">
                {/* Text Content */}
                <div className="w-full md:w-1/2 text-center md:text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-widest text-brand-dark bg-brand-gold/20 rounded-full uppercase cursor-pointer">
                            Premium Beauty Care
                        </span>

                        <h1 className="text-5xl md:text-7xl font-bold text-brand-dark leading-[1.1] mb-6 font-serif cursor-pointer">
                            Radiate Confidence <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-yellow-600">
                                With Every Look
                            </span>
                        </h1>

                        <p className="text-gray-600 text-lg md:text-xl mb-10 max-w-lg mx-auto md:mx-0 leading-relaxed cursor-pointer">
                            Experience the art of beauty at <span className="font-semibold text-brand-dark">I KHODAL Beauty Saloon</span>.
                            Where luxury meets expertise for your perfect glow.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start">
                            <Link to="/contact">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-8 py-4 bg-gradient-to-r from-brand-dark to-gray-800 text-white rounded-full font-medium shadow-xl hover:shadow-2xl transition-all w-full sm:w-auto"
                                >
                                    Book Appointment
                                </motion.button>
                            </Link>
                            <Link to="/services">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-8 py-4 bg-white text-brand-dark border border-gray-200 rounded-full font-medium hover:border-brand-gold hover:text-brand-gold transition-all shadow-md hover:shadow-lg w-full sm:w-auto"
                                >
                                    Explore Services
                                </motion.button>
                            </Link>
                        </div>
                    </motion.div>
                </div>

                {/* Hero Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="w-full md:w-1/2 relative"
                >
                    <div className="relative z-10 w-72 h-80 sm:w-96 sm:h-96 md:w-[550px] md:h-[500px] rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white mx-auto">
                        <img
                            src={homePg}
                            alt="Luxury Salon Treatment"
                            className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                        />
                        {/* Overlay Gradient at bottom for text readability if needed */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
                    </div>

                    {/* Decorative Elements behind image */}
                    <div className="absolute -top-10 -right-10 w-full h-full border-2 border-brand-gold/30 rounded-[2rem] -z-10 hidden md:block"></div>
                    <div className="absolute -bottom-5 -left-5 w-20 h-20 bg-brand-gold rounded-full blur-xl opacity-20 -z-10"></div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
