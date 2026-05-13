import { motion } from 'framer-motion';
import roseImg from '../assets/images/rose.avif';

const features = [
    { title: 'Experienced Beauticians', desc: '5+ Years of experience in skin & hair care.' },
    { title: 'Premium Products', desc: 'We use only top-rated international brands.' },
    { title: 'Safe & Hygienic', desc: 'Sterilized equipment and clean environment.' },
    { title: 'Affordable Packages', desc: 'Luxury treatments at pocket-friendly prices.' },
];

const stats = [
    { number: '100+', label: 'Happy Clients' },
    { number: '3+', label: 'Awards Won' },
    { number: '2+', label: 'Years Experience' },
];

const WhyChooseUs = () => {
    return (
        <section id="why-us" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center gap-16">
                    {/* Text Content */}
                    <div className="w-full md:w-1/2">
                        <h4 className="text-secondary font-bold text-lg uppercase tracking-wider mb-2">Why Choose Us</h4>
                        <h2 className="text-4xl font-bold text-gray-900 mb-8 font-sans">
                            We Care About Your <span className="text-accent">Glow</span>
                        </h2>
                        <div className="space-y-8">
                            {features.map((feature, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex items-start gap-4"
                                >
                                    <div className="mt-1 w-2 h-2 rounded-full bg-accent flex-shrink-0 relative top-2"></div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900">{feature.title}</h3>
                                        <p className="text-gray-600">{feature.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-6 mt-12 border-t pt-8 border-gray-100">
                            {stats.map((stat, idx) => (
                                <div key={idx}>
                                    <h3 className="text-3xl font-bold text-accent">{stat.number}</h3>
                                    <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Image/Visual */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full md:w-1/2 relative"
                    >
                        <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                            <img
                                src={roseImg}
                                alt="Spa treatment"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        {/* Decorative background element */}
                        <div className="absolute top-10 -right-10 w-full h-full bg-pink-100 rounded-3xl -z-10 transform rotate-6"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
