import { motion } from 'framer-motion';

const services = [
    {
        title: 'Facial & Skin Care',
        desc: 'Rejuvenate your skin with our glowing facial treatments suitable for all skin types.',
        icon: '✨',
    },
    {
        title: 'Hair Treatment',
        desc: 'Advanced hair spa, keratin, and styling solutions for healthy, shiny hair.',
        icon: '💇‍♀️',
    },
    {
        title: 'Bridal Makeup',
        desc: 'Look your best on your special day with our HD and Airbrush bridal makeup.',
        icon: '👰',
    },
    {
        title: 'Laser Treatment',
        desc: 'Safe and effective laser hair removal and skin resurfacing treatments.',
        icon: '🔬',
    },
    {
        title: 'Body Spa',
        desc: 'Relaxing body massages and scrubs to de-stress and revitalize your body.',
        icon: '💆‍♀️',
    },
    {
        title: 'Acne Treatment',
        desc: 'Specialized clinical treatments to cure acne and reduce pigmentation marks.',
        icon: '🧬',
    },
];

const Services = () => {
    return (
        <section id="services" className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h4 className="text-secondary font-bold text-lg uppercase tracking-wider mb-2">Our Capabilities</h4>
                    <h2 className="text-4xl font-bold text-gray-900 font-sans">World-Class Services</h2>
                    <div className="w-24 h-1 bg-accent mx-auto mt-4 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group"
                        >
                            <div className="w-16 h-16 bg-pink-50 rounded-full flex items-center justify-center text-4xl mb-6 group-hover:bg-pink-100 transition-colors">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                            <p className="text-gray-600 mb-6 leading-relaxed">{service.desc}</p>
                            <button className="text-accent font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                                Book Now <span>→</span>
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
