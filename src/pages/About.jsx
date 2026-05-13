import { motion } from 'framer-motion';

const About = () => {
    return (
        <section className="pt-32 pb-20 min-h-screen bg-white overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center gap-16">
                    {/* Image Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="w-full md:w-1/2"
                    >
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-brand-nude/20">
                            <img
                                src="https://i.pinimg.com/736x/48/35/53/483553a23e7eb2d58f802ca15ee3b08c.jpg"
                                alt="About I KHODAL Beauty Saloon"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-brand-gold/10 mix-blend-overlay"></div>
                        </div>
                    </motion.div>

                    {/* Content Section */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="w-full md:w-1/2"
                    >
                        <h4 className="text-brand-gold font-bold uppercase tracking-widest mb-2">About Us</h4>
                        <h1 className="text-5xl font-bold text-brand-dark mb-6 font-sans">I KHODAL Beauty Saloon</h1>

                        <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                            <p>
                                Welcome to <span className="font-semibold text-brand-dark">I KHODAL Beauty Saloon</span>, where beauty meets elegance.
                                Founded by <span className="font-semibold text-brand-gold">Dhruvi Zalavadiya</span>, our saloon is dedicated to providing
                                top-notch beauty services in a warm and hygienic environment.
                            </p>
                            <p>
                                We believe that self-care is not just a luxury, but a necessity. Our team of expert stylists and therapists
                                use only premium products to ensure that your skin and hair receive the best care possible.
                            </p>
                            <p>
                                Whether you need a quick touch-up or a complete bridal makeover, we are here to enhance your natural glow
                                and make you feel confident and beautiful.
                            </p>
                        </div>

                        <div className="mt-10 p-6 bg-brand-nude/10 rounded-xl border-l-4 border-brand-gold">
                            <p className="italic text-brand-dark font-medium">
                                "Beauty is about being comfortable in your own skin. It's about knowing and accepting who you are."
                            </p>
                            <p className="text-right text-sm text-brand-gold mt-2 font-bold">- Dhruvi Zalavadiya</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
