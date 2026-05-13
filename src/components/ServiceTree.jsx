import { motion } from 'framer-motion';

const ServiceTree = () => {
    const treeNodes = [
        {
            title: "Hair Care",
            desc: "Expert cuts, coloring, and treatments for healthy, beautiful hair.",
            icon: "💇‍♀️",
        },
        {
            title: "Skin Treatments",
            desc: "Advanced facials and skin rejuvenation therapies.",
            icon: "✨",
        },
        {
            title: "Makeup Artistry",
            desc: "Professional makeup services for weddings and special occasions.",
            icon: "💄",
        },
        {
            title: "Body & Nail Care",
            desc: "Relaxing spas, manicures, and pedicures.",
            icon: "💅",
        },
    ];

    return (
        <section className="py-20 bg-white relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-brand-dark mb-4">Our Expertise</h2>
                    <p className="text-gray-500 max-w-xl mx-auto">
                        We offer a comprehensive range of beauty services designed to make you look and feel your best.
                    </p>
                </div>

                <div className="relative max-w-4xl mx-auto">
                    {/* Vertical Line */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-brand-gold/30 hidden md:block"></div>

                    <div className="space-y-12">
                        {treeNodes.map((node, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 !== 0 ? "md:flex-row-reverse" : ""
                                    }`}
                            >
                                {/* Content Side */}
                                <div className={`flex-1 text-center ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                                    <div className="bg-brand-nude/10 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-brand-nude/20">
                                        <h3 className="text-2xl font-bold text-brand-dark mb-2">{node.title}</h3>
                                        <p className="text-gray-600">{node.desc}</p>
                                    </div>
                                </div>

                                {/* Center Node */}
                                <div className="relative z-10 w-12 h-12 bg-white border-4 border-brand-gold rounded-full flex items-center justify-center text-xl shadow-lg shrink-0">
                                    {node.icon}
                                </div>

                                {/* Empty Side for Balance */}
                                <div className="flex-1 hidden md:block"></div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServiceTree;
