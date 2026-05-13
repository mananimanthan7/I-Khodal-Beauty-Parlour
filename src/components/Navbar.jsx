import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import Logo from '../assets/images/ilogo-.png';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', to: '/' },
        { name: 'About', to: '/about' },
        { name: 'Services', to: '/services' },
        { name: 'Contact', to: '/contact' },
        { name: 'Blog', to: '/blog' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled || location.pathname !== '/' ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="cursor-pointer flex items-center gap-3">
                    <img src={Logo} alt="I KHODAL Beauty Saloon" className="h-12 w-auto" />
                    <div className="flex flex-col">
                        <h1 className={`text-xl font-bold font-sans tracking-widest ${scrolled || location.pathname !== '/' ? 'text-brand-dark' : 'text-brand-dark'}`}>
                            I KHODAL
                        </h1>
                        <span className={`text-xs tracking-[0.2em] uppercase ${scrolled || location.pathname !== '/' ? 'text-brand-gold' : 'text-brand-gold'}`}>
                            Beauty Saloon
                        </span>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.to}
                            className={`font-medium transition-colors hover:text-brand-gold ${location.pathname === link.to ? 'text-brand-gold' : 'text-gray-600'}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link to="/contact">
                        <button className="bg-brand-gold hover:bg-yellow-600 text-white px-6 py-2 rounded-full font-medium transition-transform transform hover:scale-105 shadow-md">
                            Book Now
                        </button>
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <button onClick={() => setIsOpen(!isOpen)} className="text-brand-dark text-2xl">
                        {isOpen ? <HiX /> : <HiMenuAlt3 />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white shadow-lg overflow-hidden border-t border-gray-100"
                    >
                        <div className="flex flex-col items-center py-6 space-y-6">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.to}
                                    onClick={() => setIsOpen(false)}
                                    className={`text-lg font-medium hover:text-brand-gold transition-colors ${location.pathname === link.to ? 'text-brand-gold' : 'text-gray-700'}`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link to="/contact" onClick={() => setIsOpen(false)}>
                                <button className="bg-brand-gold text-white px-8 py-3 rounded-full font-medium shadow-lg">
                                    Book Appointment
                                </button>
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
