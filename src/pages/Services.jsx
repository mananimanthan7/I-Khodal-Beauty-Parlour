import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

import { serviceCategories } from '../data/services';

const Services = () => {
    return (
        <section className="pt-32 pb-20 min-h-screen bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-nude/50 via-white to-brand-blush/30 relative overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                {/* Subtle Moving Sheen Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-[shimmer_3s_infinite] pointer-events-none"></div>


                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <span className="text-brand-gold font-bold uppercase tracking-wider text-sm">Transparent Pricing</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mt-2 mb-4">Our Service Menu</h1>
                    <p className="text-gray-500 max-w-2xl mx-auto">
                        Discover our comprehensive range of beauty treatments designed to enhance your natural elegance.
                        Prices are subject to change based on hair length and skin type.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
                    {serviceCategories.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white/30 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/60 hover:shadow-2xl hover:bg-white/40 transition-all duration-300 relative overflow-hidden group"
                        >
                            {/* Decorative Header Background */}
                            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-nude to-brand-gold"></div>

                            <h3 className="text-2xl font-bold text-brand-dark mb-6 flex items-center gap-3">
                                <span className="w-2 h-2 rounded-full bg-brand-gold"></span>
                                {category.title}
                            </h3>

                            <ul className="space-y-4">
                                {category.items.map((item, idx) => (
                                    <li key={idx} className="flex justify-between items-center text-gray-700 border-b border-dashed border-gray-200 pb-2 last:border-0 hover:bg-brand-nude/5 transition-colors p-2 rounded-lg">
                                        <span className="font-medium">{item.name}</span>
                                        <span className="font-bold text-brand-gold whitespace-nowrap ml-4">{item.price}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mt-16 text-center"
                >
                    <p className="text-gray-500 italic mb-6">
                        * Prices are indicative and may vary based on consultation.
                    </p>
                    <Link to="/contact">
                        <button className="bg-brand-dark text-white px-8 py-3 rounded-full font-medium hover:bg-brand-gold transition-colors shadow-lg">
                            Book an Appointment
                        </button>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default Services;
