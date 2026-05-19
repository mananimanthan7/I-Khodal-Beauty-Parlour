import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaInstagram, FaWhatsapp, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import FooterLogo from '../assets/images/ilogo2-.png';

const Footer = () => {
    return (
        <footer className="bg-brand-dark text-white pt-16 pb-8 border-t border-brand-gold/30">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-2 mb-6">
                            <img src={FooterLogo} alt="Logo" className="h-12 w-auto brightness-0 invert" />
                            <span className="text-2xl font-bold font-serif tracking-wide text-brand-gold">I KHODAL</span>
                        </div>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            Experience the ultimate beauty treatments with our expert beauticians. We bring out the best in you.
                        </p>
                        <div className="flex gap-4">
                            <a href="https://instagram.com/i_khodal_beautysaloon" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-white transition-all transform hover:scale-110">
                                <FaInstagram />
                            </a>
                            <a href="https://wa.me/919624329479" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-white transition-all transform hover:scale-110">
                                <FaWhatsapp />
                            </a>
                        </div>
                    </motion.div>

                    {/* Quick Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        <h3 className="text-xl font-bold mb-6 text-brand-gold">Quick Links</h3>
                        <ul className="space-y-3 text-gray-400">
                            {['About', 'Services', 'Gallery', 'Testimonials', 'Contact'].map((item) => (
                                <li key={item}>
                                    <Link to={`/${item.toLowerCase().replace(' ', '-')}`} className="hover:text-brand-gold transition-colors flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 bg-brand-gold rounded-full"></span>
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <h3 className="text-xl font-bold mb-6 text-brand-gold">Contact Us</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li className="flex items-start gap-3">
                                <FaMapMarkerAlt className="mt-1 text-brand-gold flex-shrink-0" />
                                <span>Behind Patel Samajvadi, Khodiyar Plot, Lodhika</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <FaPhoneAlt className="text-brand-gold flex-shrink-0" />
                                <span>+91 9624329479</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <FaEnvelope className="text-brand-gold flex-shrink-0" />
                                <span>info@ikhodal.com</span>
                            </li>
                        </ul>
                    </motion.div>

                    {/* Map Embed */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        <h3 className="text-xl font-bold mb-6 text-brand-gold">Location</h3>
                        <div className="rounded-xl overflow-hidden shadow-lg h-48 border border-white/10">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3695.8845030864377!2d70.62645307772591!3d22.13037889699561!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjLCsDA3JzQ5LjQiTiA3MMKwMzcnNTIuOCJF!5e0!3m2!1sen!2sin!4v1766214166738!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                title="Footer Map"
                                className="filter grayscale hover:grayscale-0 transition-all duration-500"
                            ></iframe>
                        </div>
                    </motion.div>
                </div>

                <div className="border-t border-white/10 mt-12 pt-8 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} I KHODAL Beauty Saloon. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
