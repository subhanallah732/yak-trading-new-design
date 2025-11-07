'use client';

import Navbar from '@/components/Navbar';
import { motion } from 'framer-motion';
import { Target, Eye, Globe, Shield, TrendingUp, Truck, Users, Recycle, Package, ShoppingCart } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            {/* Hero Section */}
            <section className="py-20 bg-slate-900 text-white mt-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        className="text-center"
                    >
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">
                            About YAK Trading
                        </h1>
                        <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                            Leading Pakistan's used clothing and textile import industry with quality, reliability, and sustainable practices since our inception.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Mission & Vision Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Mission */}
                        <motion.div
                            initial={{ x: -50, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="bg-slate-50 rounded-2xl p-8"
                        >
                            <div className="flex items-center mb-6">
                                <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center mr-4">
                                    <Target className="w-6 h-6 text-white" />
                                </div>
                                <h2 className="text-3xl font-bold text-slate-900">Our Mission</h2>
                            </div>
                            <p className="text-slate-700 text-lg leading-relaxed">
                                At <strong>YAK Trading</strong>, our mission is to bridge the gap between global textile suppliers and the local Pakistani market by delivering high-quality used clothing, footwear, and household textiles at competitive prices. We are dedicated to maintaining integrity, transparency, and long-term partnerships with our suppliers and customers while contributing to sustainable textile reuse and recycling in Pakistan.
                            </p>
                        </motion.div>

                        {/* Vision */}
                        <motion.div
                            initial={{ x: 50, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="bg-slate-50 rounded-2xl p-8"
                        >
                            <div className="flex items-center mb-6">
                                <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center mr-4">
                                    <Eye className="w-6 h-6 text-white" />
                                </div>
                                <h2 className="text-3xl font-bold text-slate-900">Our Vision</h2>
                            </div>
                            <p className="text-slate-700 text-lg leading-relaxed">
                                Our vision is to become Pakistan's most trusted and innovative importer of used clothing and textile goods — a brand known for quality, reliability, and customer satisfaction. We aim to expand our operations with advanced sorting facilities, improved logistics, and a broader range of international imports to serve every region of Pakistan efficiently and responsibly.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="py-20 bg-slate-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ y: 30, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                            Why Choose YAK Trading
                        </h2>
                        <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                            We believe that our customers deserve the best — reliable products, fair pricing, and professional service.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                icon: Globe,
                                title: 'Global Sourcing Network',
                                description: 'We import high-quality used clothing, shoes, and household textiles directly from the USA, Europe, China, Korea, and the UK.'
                            },
                            {
                                icon: Shield,
                                title: 'Quality Sorting & Grading',
                                description: 'Our dedicated sorting and grading center carefully inspects and categorizes each item to maintain quality standards.'
                            },
                            {
                                icon: TrendingUp,
                                title: 'Competitive Wholesale Pricing',
                                description: 'With strong supplier relationships and efficient logistics, we offer highly competitive prices for all order sizes.'
                            },
                            {
                                icon: Truck,
                                title: 'Nationwide Delivery',
                                description: 'We provide delivery services all across Pakistan, making it easy for customers in any region to receive their goods.'
                            },
                            {
                                icon: Users,
                                title: 'Trusted Experience',
                                description: 'Years of experience in import and wholesale business with long-term relationships based on trust and reliability.'
                            },
                            {
                                icon: Recycle,
                                title: 'Sustainable Textile Reuse',
                                description: 'Promoting reuse of global textile goods to reduce waste and support environmental sustainability.'
                            }
                        ].map((feature, index) => (
                            <motion.div
                                key={feature.title}
                                initial={{ y: 50, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.6 }}
                                whileHover={{ y: -5, transition: { duration: 0.3 } }}
                                className="bg-slate-800 rounded-xl p-8 text-center hover:bg-slate-700 transition-all duration-300"
                            >
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full mb-6">
                                    <feature.icon className="w-8 h-8 text-slate-800" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">
                                    {feature.title}
                                </h3>
                                <p className="text-slate-300 leading-relaxed">
                                    {feature.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ y: 30, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                            Our Services
                        </h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            Beyond importing and wholesaling — we provide a complete range of services designed to ensure efficiency, transparency, and reliability.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                icon: Package,
                                title: 'Product Sorting & Grading',
                                description: 'We operate our own dedicated sorting and grading center in Karachi, where all imported goods are carefully inspected and categorized by quality, type, and season.'
                            },
                            {
                                icon: ShoppingCart,
                                title: 'Wholesale & Bulk Supply',
                                description: 'Specializing in bulk sales of used clothing, shoes, and household textiles. Customers can purchase by kilogram, bale, or full container.'
                            },
                            {
                                icon: TrendingUp,
                                title: 'Container & Bale Sales',
                                description: 'Flexible buying options including Full Container Loads for large-volume buyers and Bale Purchases for small and medium retailers.'
                            },
                            {
                                icon: Truck,
                                title: 'Nationwide Delivery',
                                description: 'Nationwide delivery services across Pakistan through our logistics network. Minimum order: 1,000kg, 5 bales, or one full container.'
                            },
                            {
                                icon: Globe,
                                title: 'Reliable Sourcing Network',
                                description: 'Long-term partners and suppliers across USA, Europe, China, Korea, and UK ensuring consistent and diverse supply year-round.',

                            },
                            {
                                icon: Recycle,
                                title: 'Sustainability Focused',
                                description:
                                    'We actively promote textile reuse and recycling, helping reduce waste while supporting environmental sustainability in Pakistan.',
                            },
                        ].map((service, index) => (
                            <motion.div
                                key={service.title}
                                initial={{ y: 50, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.6 }}
                                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                                className="bg-slate-50 rounded-xl p-8 text-center hover:shadow-xl transition-all duration-300"
                            >
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-800 rounded-full mb-6">
                                    <service.icon className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">
                                    {service.title}
                                </h3>
                                <p className="text-slate-600 leading-relaxed">
                                    {service.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-slate-800 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ y: 30, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Ready to Partner with YAK Trading?
                        </h2>
                        <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
                            Join hundreds of satisfied customers across Pakistan who trust us for quality used clothing and textiles.
                        </p>
                        <Link href="/#contact" className="bg-white text-slate-900 px-8 py-3 rounded-lg font-semibold hover:bg-slate-100 transition-colors duration-300">
                            Get Started Today
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}