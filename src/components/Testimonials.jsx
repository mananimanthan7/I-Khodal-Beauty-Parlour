import { motion } from 'framer-motion';

const testimonials = [
    {
        name: "Sarah Jenkins",
        message: "Absolutely the best facial I've ever had! My skin feels so soft and glowing. specific mention to the friendly staff.",
        service: "Hydra Facial"
    },
    {
        name: "Priya Sharma",
        message: "I got my bridal makeup done here and it was flawless. They made me feel like a queen on my big day.",
        service: "Bridal Makeup"
    },
    {
        name: "Emily Clark",
        message: "Great ambiance and professional service. The laser treatment results are amazing after just two sessions.",
        service: "Laser Treatment"
    }
];

const Testimonials = () => {
    return (
        <section id="testimonials" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h4 className="text-secondary font-bold text-lg uppercase tracking-wider mb-2">Testimonials</h4>
                    <h2 className="text-4xl font-bold text-gray-900 font-sans">What Clients Say</h2>
                    <div className="w-24 h-1 bg-accent mx-auto mt-4 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            className="bg-pink-50 p-8 rounded-2xl relative shadow-sm"
                        >
                            <div className="text-accent text-6xl opacity-20 absolute top-4 left-6">"</div>
                            <p className="text-gray-600 mb-6 italic relative z-10">{t.message}</p>
                            <div>
                                <h5 className="font-bold text-gray-900">{t.name}</h5>
                                <p className="text-sm text-accent font-medium">{t.service}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
