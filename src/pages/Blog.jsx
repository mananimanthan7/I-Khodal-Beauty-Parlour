import { motion } from 'framer-motion';
import blg1 from '../assets/images/blg1.avif';
import blg2 from '../assets/images/blg2.avif';
import blg3 from '../assets/images/blg3.avif';

const blogPosts = [
    {
        title: "5 Tips for Glowing Skin in Winter",
        category: "Skin Care",
        date: "Dec 15, 2025",
        image: blg1,
        excerpt: "Winter can be harsh on your skin. Here are 5 expert tips to keep your skin hydrated and glowing throughout the cold season."
    },
    {
        title: "Bridal Beauty Checklist",
        category: "Makeup",
        date: "Dec 10, 2025",
        image: blg2,
        excerpt: "Getting married soon? Follow our ultimate bridal beauty checklist to ensure you look perfect on your big day."
    },
    {
        title: "Why Hair Spa is Essential",
        category: "Hair Care",
        date: "Dec 05, 2025",
        image: blg3,
        excerpt: "Is your hair feeling dry and frizzy? Discover why regular hair spa treatments can transform your hair health."
    }
];

const Blog = () => {
    return (
        <section className="pt-32 pb-20 min-h-screen bg-white">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl font-bold text-brand-dark mb-4">Beauty Tips & Insights</h1>
                    <p className="text-gray-500 max-w-xl mx-auto">
                        Stay updated with the latest trends and expert advice from I KHODAL Beauty Saloon.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {blogPosts.map((post, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group border border-gray-100"
                        >
                            <div className="h-64 overflow-hidden relative">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                />
                                <span className="absolute top-4 left-4 bg-brand-gold text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                    {post.category}
                                </span>
                            </div>
                            <div className="p-8">
                                <div className="flex items-center text-xs text-gray-400 mb-3">
                                    <span>{post.date}</span>
                                </div>
                                <h3 className="text-xl font-bold text-brand-dark mb-3 group-hover:text-brand-gold transition-colors line-clamp-2">
                                    {post.title}
                                </h3>
                                <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed">
                                    {post.excerpt}
                                </p>
                                <button className="text-brand-gold font-semibold text-sm hover:underline">
                                    Read More →
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Blog;
