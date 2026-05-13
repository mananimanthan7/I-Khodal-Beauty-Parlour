import { motion } from 'framer-motion';
import aboutImg from '../assets/images/about.jpg';

const About = () => {
    return (
        <section id="about" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center gap-12">
                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full md:w-1/2"
                    >
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src={aboutImg}
                                alt="Beauty Clinic Interior"
                                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                        </div>
                    </motion.div>

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full md:w-1/2"
                    >
                        <h4 className="text-secondary font-bold text-lg uppercase tracking-wider mb-2">About Us</h4>
                        <h2 className="text-4xl font-bold text-gray-900 mb-6 font-sans">
                            Experience the Best in <br /> <span className="text-accent">Beauty & Wellness</span>
                        </h2>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            At BeautiClinic, we are dedicated to bringing out your inner radiance.
                            Our team of certified professionals uses top-tier, hygienic products to ensure
                            safe and effective treatments tailored just for you.
                        </p>
                        <p className="text-gray-600 mb-8 leading-relaxed">
                            Whether you need a rejuvenating facial, specialized skin treatment, or a
                            bridal makeover, we provide a serene environment where you can relax and revive.
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-pink-100 rounded-lg text-accent">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                </div>
                                <div>
                                    <h5 className="font-bold text-gray-900">Certified Experts</h5>
                                    <p className="text-sm text-gray-500">Trained professionals.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-pink-100 rounded-lg text-accent">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
                                </div>
                                <div>
                                    <h5 className="font-bold text-gray-900">Premium Products</h5>
                                    <p className="text-sm text-gray-500">100% Safe & Hygienic.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
