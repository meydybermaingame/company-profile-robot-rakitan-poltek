"use client";

import { motion } from "framer-motion";
import { Card, CardBody, CardHeader } from "@nextui-org/card";
import { Button } from "@nextui-org/button";
import Link from "next/link";
import { Chip } from "@nextui-org/chip";
import GridMotion from "@/components/GridMotion";

const services = [
    {
        icon: "📱",
        title: "Aplikasi Android",
        description: "Aplikasi mobile native/hybrid performa tinggi dengan UI/UX modern yang memukau.",
        features: ["Native & Hybrid Development", "Material Design 3", "Offline Support", "Push Notifications"],
        color: "from-green-500 to-emerald-500"
    },
    {
        icon: "🌐",
        title: "Web Development",
        description: "Website responsif dan sistem informasi kompleks menggunakan teknologi terkini.",
        features: ["React & Next.js", "Responsive Design", "SEO Optimized", "PWA Support"],
        color: "from-blue-500 to-cyan-500"
    },
    {
        icon: "📡",
        title: "IoT & WSN",
        description: "Solusi Internet of Things cerdas untuk monitoring dan otomatisasi sistem.",
        features: ["Sensor Integration", "Real-time Monitoring", "Cloud Integration", "Smart Automation"],
        color: "from-purple-500 to-pink-500"
    },
    {
        icon: "⚙️",
        title: "Custom Project",
        description: "Realisasikan ide unik Anda dalam bentuk hardware maupun software.",
        features: ["Tailored Solutions", "Hardware Integration", "Custom Development", "Scalable Architecture"],
        color: "from-orange-500 to-red-500"
    },
    {
        icon: "💻",
        title: "Service & Hardware",
        description: "Perawatan dan perbaikan laptop/PC dengan penanganan profesional.",
        features: ["Hardware Repair", "Software Installation", "Performance Tuning", "Data Recovery"],
        color: "from-indigo-500 to-purple-500"
    },
];

const process = [
    { step: "01", title: "Konsultasi", desc: "Diskusi kebutuhan dan analisis proyek" },
    { step: "02", title: "Planning", desc: "Perencanaan detail dan estimasi timeline" },
    { step: "03", title: "Development", desc: "Pengembangan dengan update berkala" },
    { step: "04", title: "Testing", desc: "Quality assurance dan bug fixing" },
    { step: "05", title: "Deployment", desc: "Peluncuran dan monitoring" },
    { step: "06", title: "Support", desc: "Maintenance dan dukungan teknis" },
];

export default function LearnMorePage() {
    return (
        <main className="relative min-h-screen overflow-hidden bg-transparent text-white">
            {/* GridMotion Background */}
            <div className="fixed inset-0 z-0 w-full h-full overflow-hidden pointer-events-none">
                <GridMotion items={[
                    'Services',
                    'Innovation',
                    'Development',
                    'Quality',
                    'Support',
                    'Technology',
                    'Web',
                    'Mobile',
                    'IoT',
                    'Custom',
                ]} />
            </div>

            {/* Hero Section */}
            <div className="relative z-10 container mx-auto px-6 py-12">
                <Link href="/">
                    <motion.div
                        whileHover={{ x: -5 }}
                        className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-8 cursor-pointer"
                    >
                        <span>←</span>
                        <span>Kembali ke Beranda</span>
                    </motion.div>
                </Link>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                        Layanan Kami
                    </h1>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        Solusi teknologi lengkap dari konsep hingga implementasi. Kami siap membantu mewujudkan visi digital Anda dengan teknologi terkini.
                    </p>
                </motion.div>

                <div className="flex flex-wrap justify-center gap-8 mb-20">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="w-full md:w-[45%] lg:w-[30%] min-w-[300px]"
                        >
                            <Card className="h-full bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/30 transition-all group">
                                <CardHeader className="flex flex-col items-center gap-4 p-6 text-center">
                                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-3xl group-hover:scale-110 transition-transform`}>
                                        {service.icon}
                                    </div>
                                    <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                                </CardHeader>
                                <CardBody className="px-6 pb-6 pt-0 text-center">
                                    <p className="text-gray-300 mb-4">{service.description}</p>
                                    <div className="flex flex-wrap justify-center gap-2">
                                        {service.features.map((feature, i) => (
                                            <Chip key={i} size="sm" variant="flat" className="bg-white/10 text-white">
                                                {feature}
                                            </Chip>
                                        ))}
                                    </div>
                                </CardBody>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Process Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mb-20"
                >
                    <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                        Alur Kerja Kami
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {process.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.6 + index * 0.1 }}
                                whileHover={{ scale: 1.05 }}
                            >
                                <Card className="bg-white/5 backdrop-blur-md border border-white/10">
                                    <CardBody className="p-6">
                                        <div className="text-5xl font-bold text-blue-400/30 mb-2">{item.step}</div>
                                        <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                                        <p className="text-gray-400">{item.desc}</p>
                                    </CardBody>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className="text-center"
                >
                    <Card className="bg-gradient-to-r from-blue-600 to-purple-600 border-none">
                        <CardBody className="p-12">
                            <h2 className="text-4xl font-bold mb-4 text-white">Siap Memulai Proyek Anda?</h2>
                            <p className="text-blue-100 mb-8 text-xl">
                                Konsultasi gratis untuk diskusikan kebutuhan proyek Anda
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link href="/get-started">
                                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                        <Button size="lg" className="bg-white text-blue-600 font-bold px-8">
                                            Mulai Sekarang
                                        </Button>
                                    </motion.div>
                                </Link>
                                <Link href="/">
                                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                        <Button size="lg" variant="bordered" className="border-white text-white font-bold px-8">
                                            Kembali ke Home
                                        </Button>
                                    </motion.div>
                                </Link>
                            </div>
                        </CardBody>
                    </Card>
                </motion.div>
            </div>
        </main>
    );
}
