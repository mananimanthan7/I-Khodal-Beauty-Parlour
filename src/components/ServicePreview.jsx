import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import special1 from '../assets/images/special1.avif';

const ServicePreview = () => {
    const previewServices = [
        { name: "Gold Facial", price: "₹300" },
        { name: "O3+ Radiance Facial", price: "₹500" },
        { name: "Hair Spa & Treatment", price: "₹450+" },
        { name: "Bridal Makeup", price: "₹950" },
    ];

    return (
        <section className="py-20 bg-brand-nude/10">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="md:w-1/2"
                    >
                        <h4 className="text-brand-gold font-bold uppercase tracking-widest mb-2">Our Menu</h4>
                        <h2 className="text-4xl font-bold text-brand-dark mb-6">Experience Premium Beauty Services</h2>
                        <p className="text-gray-600 mb-8 leading-relaxed">
                            From revitalizing facials to stunning makeovers, our expert services are designed to enhance your natural beauty.
                            Explore our affordable luxury treatments.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                            {previewServices.map((service, index) => (
                                <div key={index} className="flex justify-between items-center bg-white/60 backdrop-blur-sm p-4 rounded-lg shadow-sm border border-white/50">
                                    <span className="font-semibold text-brand-dark">{service.name}</span>
                                    <span className="text-brand-gold font-bold">{service.price}</span>
                                </div>
                            ))}
                        </div>

                        <Link to="/services">
                            <button className="flex items-center gap-3 bg-brand-dark text-white px-8 py-4 rounded-full font-medium hover:bg-brand-gold transition-colors shadow-lg group">
                                View Full Price List
                                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </Link>
                    </motion.div>

                    {/* Image/Visual Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="md:w-1/2 relative"
                    >
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                            <img
                                src={special1}
                                alt="Beauty Services"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                            <div className="absolute bottom-6 left-6 text-white">
                                <p className="font-bold text-xl">Special Care For You</p>
                                <p className="text-sm opacity-90">Only the best products used</p>
                            </div>
                        </div>
                        {/* Decorative Circle */}
                        <div className="absolute -top-6 -right-6 w-24 h-24 bg-brand-blush rounded-full -z-10 blur-xl opacity-60"></div>
                        <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-gold rounded-full -z-10 blur-xl opacity-40"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default ServicePreview;
