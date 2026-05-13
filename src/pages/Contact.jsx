import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaPhoneAlt, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import { serviceCategories } from '../data/services';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        service: '',
        date: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const { name, phone, service, date, message } = formData;

        // Validation (Basic)
        if (!name || !phone || !service || !date) {
            alert("Please fill in all required fields.");
            return;
        }

        const whatsappMessage = `📍 *New Appointment Request*%0A` +
            `👤 *Name:* ${name}%0A` +
            `📞 *Phone:* ${phone}%0A` +
            `💇 *Service:* ${service}%0A` +
            `📅 *Date:* ${date}%0A` +
            `💬 *Message:* ${message || "N/A"}`;

        // const whatsappURL = `https://wa.me/919624329479?text=${whatsappMessage}`; 
        // Note: The user prompt asked to use encodeURIComponent but also gave a specific format. I will use encodeURIComponent for the variable parts to ensure safety.

        const encodedMessage = `📍 *New Appointment Request*%0A` +
            `👤 *Name:* ${encodeURIComponent(name)}%0A` +
            `📞 *Phone:* ${encodeURIComponent(phone)}%0A` +
            `💇 *Service:* ${encodeURIComponent(service)}%0A` +
            `📅 *Date:* ${encodeURIComponent(date)}%0A` +
            `💬 *Message:* ${encodeURIComponent(message || "N/A")}`;

        // Constructing the final URL based on the user's specific request structure
        // User said: Use https://wa.me/919624329479?text= with encodeURIComponent
        const finalURL = `https://wa.me/919624329479?text=${encodedMessage}`;

        window.open(finalURL, "_blank");

        // Optional: Reset form after redirection
        // setFormData({ name: '', phone: '', service: '', date: '', message: '' });
    };

    return (
        <section className="pt-32 pb-20 min-h-screen bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-nude/50 via-white to-brand-blush/30 relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">


                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl font-bold text-brand-dark mb-4">Get In Touch</h1>
                    <p className="text-gray-500 max-w-xl mx-auto">
                        We are here to help you shine. Reach out to us for appointments and queries.
                    </p>
                </motion.div>

                <div className="flex flex-col lg:flex-row gap-12">

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="w-full lg:w-1/3 space-y-8"
                    >
                        <div className="bg-white/30 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-white/60">
                            <h3 className="text-xl font-bold text-brand-dark mb-6">Contact Information</h3>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-brand-nude/20 rounded-full flex items-center justify-center text-brand-gold mt-1">
                                        <FaPhoneAlt />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-gray-900">Phone</h5>
                                        <p className="text-gray-600">9624329479</p>
                                        <p className="text-xs text-gray-400 mt-1">Owner: Dhruvi Zalavadiya</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-brand-nude/20 rounded-full flex items-center justify-center text-brand-gold mt-1">
                                        <FaMapMarkerAlt />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-gray-900">Address</h5>
                                        <p className="text-gray-600">Behind Patel Samajvadi, Khodiyar Plot, Lodhika</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-brand-nude/20 rounded-full flex items-center justify-center text-brand-gold mt-1">
                                        <FaClock />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-gray-900">Hours</h5>
                                        <p className="text-gray-600">Mon - Sat: 10:00 AM - 8:00 PM</p>
                                        <p className="text-gray-600">Sunday: Closed</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Map */}
                        <div className="bg-white/30 backdrop-blur-lg p-2 rounded-2xl shadow-xl border border-white/60 h-64 overflow-hidden">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3695.8845030864377!2d70.62645307772591!3d22.13037889699561!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjLCsDA3JzQ5LjQiTiA3MMKwMzcnNTIuOCJF!5e0!3m2!1sen!2sin!4v1766214166738!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                title="Lodhika Map"
                            ></iframe>
                        </div>
                    </motion.div>

                    {/* Booking Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="w-full lg:w-2/3 bg-white/30 backdrop-blur-lg rounded-2xl p-8 lg:p-10 shadow-xl border-t-4 border-brand-gold border-x border-b border-white/60"
                    >
                        <h3 className="text-2xl font-bold mb-8 text-brand-dark">Book an Appointment</h3>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                    <input
                                        type="text" name="name" required
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-colors bg-gray-50"
                                        placeholder="Your Name"
                                        onChange={handleChange}
                                        value={formData.name}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                                    <input
                                        type="tel" name="phone" required
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-colors bg-gray-50"
                                        placeholder="+91 98765 43211"
                                        onChange={handleChange}
                                        value={formData.phone}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date</label>
                                    <input
                                        type="date" name="date" required
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-colors bg-gray-50"
                                        onChange={handleChange}
                                        value={formData.date}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Service</label>
                                    <select
                                        name="service" required
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-colors bg-gray-50"
                                        onChange={handleChange}
                                        value={formData.service}
                                    >
                                        <option value="" disabled>Select Service</option>
                                        {/* Group Services by Category */}
                                        {serviceCategories.map((category, index) => (
                                            <optgroup key={index} label={category.title}>
                                                {category.items.map((item, idx) => (
                                                    <option key={`${index}-${idx}`} value={`${item.name} (${item.price})`}>
                                                        {item.name} - {item.price}
                                                    </option>
                                                ))}
                                            </optgroup>
                                        ))}
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Message (Optional)</label>
                                <textarea
                                    name="message"
                                    rows="4"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-colors bg-gray-50 resize-none"
                                    placeholder="Any specific requirements?"
                                    onChange={handleChange}
                                    value={formData.message}
                                ></textarea>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                className="w-full bg-[#25D366] text-white font-bold py-4 rounded-lg hover:bg-[#128C7E] transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                            >
                                <FaWhatsapp className="text-xl" />
                                Book via WhatsApp
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>


        </section>
    );
};

export default Contact;
