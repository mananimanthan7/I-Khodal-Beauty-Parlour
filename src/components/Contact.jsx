import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaPhoneAlt, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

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

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:5000/api/appointments', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                alert('Thank you! We will confirm your appointment shortly.');
                setFormData({ name: '', phone: '', service: '', date: '', message: '' });
            } else {
                alert('Something went wrong. Please try again.');
                console.error('Failed to submit', await res.json());
            }
        } catch (err) {
            console.error(err);
            alert('Error connecting to server.');
        }
    };

    return (
        <section id="contact" className="py-20 bg-gray-900 text-white relative">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row gap-16">

                    {/* Contact Info */}
                    <div className="w-full md:w-1/2">
                        <h4 className="text-accent font-bold text-lg uppercase tracking-wider mb-2">Get In Touch</h4>
                        <h2 className="text-4xl font-bold mb-8">Book Your Appointment</h2>
                        <p className="text-gray-400 mb-10 leading-relaxed">
                            Ready to enhance your beauty? Fill out the form or contact us directly.
                            We are open 7 days a week.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-accent">
                                    <FaPhoneAlt />
                                </div>
                                <div>
                                    <h5 className="font-bold text-lg">Call Us</h5>
                                    <p className="text-gray-400">+1 234 567 8900</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-accent">
                                    <FaMapMarkerAlt />
                                </div>
                                <div>
                                    <h5 className="font-bold text-lg">Location</h5>
                                    <p className="text-gray-400">123 Beauty Lane, Rose Garden, City</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-accent">
                                    <FaClock />
                                </div>
                                <div>
                                    <h5 className="font-bold text-lg">Working Hours</h5>
                                    <p className="text-gray-400">Mon-Sun: 10:00 AM - 8:00 PM</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Booking Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="w-full md:w-1/2 bg-white rounded-2xl p-8 text-gray-800 shadow-2xl"
                    >
                        <h3 className="text-2xl font-bold mb-6">Request an Appointment</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                <input
                                    type="text" name="name" required
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors"
                                    placeholder="John Doe"
                                    onChange={handleChange}
                                    value={formData.name}
                                />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                    <input
                                        type="tel" name="phone" required
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                        placeholder="+1 234 567 8900"
                                        onChange={handleChange}
                                        value={formData.phone}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Date</label>
                                    <input
                                        type="date" name="date" required
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                        onChange={handleChange}
                                        value={formData.date}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Service</label>
                                <select
                                    name="service" required
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                    onChange={handleChange}
                                    value={formData.service}
                                >
                                    <option value="" disabled>Select a Service</option>
                                    <option value="facial">Facial & Skin Care</option>
                                    <option value="hair">Hair Treatment</option>
                                    <option value="makeup">Bridal Makeup</option>
                                    <option value="laser">Laser Treatment</option>
                                    <option value="spa">Body Spa</option>
                                </select>
                            </div>

                            <button type="submit" className="w-full bg-accent text-white font-bold py-4 rounded-lg hover:bg-pink-700 transition-colors mt-4 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                                Confirm Booking
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>

            {/* Floating WhatsApp Button */}
            <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-transform hover:scale-110 z-50 flex items-center justify-center text-3xl"
            >
                <FaWhatsapp />
            </a>
        </section>
    );
};

export default Contact;
