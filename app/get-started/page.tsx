"use client";

import { motion } from "framer-motion";
import { Button } from "@nextui-org/button";
import { Input, Textarea } from "@nextui-org/input";
import { Card, CardBody } from "@nextui-org/card";
import Link from "next/link";
import { WavingRobot } from "@/components/WavingRobot";
import GridMotion from "@/components/GridMotion";
import { useState } from "react";

export default function GetStartedPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        project: "",
        message: ""
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Create message object with timestamp and ID
        const message = {
            id: Date.now(),
            ...formData,
            date: new Date().toLocaleString('id-ID', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit'
            })
        };

        // Get existing messages from localStorage
        const existingMessages = JSON.parse(localStorage.getItem('customerMessages') || '[]');

        // Add new message
        existingMessages.push(message);

        // Save to localStorage
        localStorage.setItem('customerMessages', JSON.stringify(existingMessages));

        // Show success message with alert
        alert(
            '✅ Pesan Berhasil Terkirim!\n\n' +
            'Terima kasih, ' + formData.name + '!\n' +
            'Kami akan segera menghubungi Anda melalui:\n\n' +
            '📧 Email: ' + formData.email + '\n' +
            '📱 WhatsApp: ' + formData.phone + '\n\n' +
            'Pesan Anda sudah tersimpan di sistem kami.'
        );

        // Reset form
        setFormData({
            name: "",
            email: "",
            phone: "",
            project: "",
            message: ""
        });
    };

    return (
        <main className="relative min-h-screen overflow-hidden bg-transparent text-white">
            {/* GridMotion Background */}
            <div className="fixed inset-0 z-0 w-full h-full overflow-hidden pointer-events-none">
                <GridMotion items={[
                    'Robot',
                    'Innovation',
                    'Technology',
                    'Future',
                    'AI',
                    'IoT',
                    'Web',
                    'Mobile',
                    'Custom',
                    'Smart',
                ]} />
            </div>

            <div className="relative z-10 container mx-auto px-4 sm:px-6 py-8 sm:py-12">
                {/* Back Button */}
                <Link href="/">
                    <motion.div
                        whileHover={{ x: -5 }}
                        className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-6 sm:mb-8 cursor-pointer"
                    >
                        <span>←</span>
                        <span className="text-sm sm:text-base">Kembali ke Beranda</span>
                    </motion.div>
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
                    {/* Left Side - Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                            Hubungi Kami
                        </h1>
                        <p className="text-base sm:text-lg text-gray-300 mb-6 sm:mb-8">
                            Ceritakan ide Anda, dan kami akan membantu mewujudkannya menjadi kenyataan.
                        </p>

                        <Card className="bg-white/5 backdrop-blur-md border border-white/10">
                            <CardBody className="p-8">
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <Input
                                        label="Nama Lengkap"
                                        placeholder="Masukkan nama Anda"
                                        variant="bordered"
                                        size="lg"
                                        classNames={{
                                            input: "text-white",
                                            label: "text-gray-300",
                                            inputWrapper: "border-white/20 hover:border-white/40"
                                        }}
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        required
                                    />

                                    <Input
                                        label="Email"
                                        type="email"
                                        placeholder="email@example.com"
                                        variant="bordered"
                                        size="lg"
                                        classNames={{
                                            input: "text-white",
                                            label: "text-gray-300",
                                            inputWrapper: "border-white/20 hover:border-white/40"
                                        }}
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        required
                                    />

                                    <Input
                                        label="Nomor WhatsApp"
                                        placeholder="+62 812 3456 7890"
                                        variant="bordered"
                                        size="lg"
                                        classNames={{
                                            input: "text-white",
                                            label: "text-gray-300",
                                            inputWrapper: "border-white/20 hover:border-white/40"
                                        }}
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        required
                                    />

                                    <Input
                                        label="Jenis Proyek"
                                        placeholder="Web App, Mobile App, IoT, dll"
                                        variant="bordered"
                                        size="lg"
                                        classNames={{
                                            input: "text-white",
                                            label: "text-gray-300",
                                            inputWrapper: "border-white/20 hover:border-white/40"
                                        }}
                                        value={formData.project}
                                        onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                                        required
                                    />

                                    <Textarea
                                        label="Pesan"
                                        placeholder="Ceritakan detail proyek atau pertanyaan Anda..."
                                        variant="bordered"
                                        size="lg"
                                        minRows={4}
                                        classNames={{
                                            input: "text-white",
                                            label: "text-gray-300",
                                            inputWrapper: "border-white/20 hover:border-white/40"
                                        }}
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        required
                                    />

                                    <motion.div
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <Button
                                            type="submit"
                                            size="lg"
                                            color="primary"
                                            className="w-full font-semibold text-lg"
                                        >
                                            Kirim Pesan 🚀
                                        </Button>
                                    </motion.div>
                                </form>
                            </CardBody>
                        </Card>

                        {/* Quick Contact */}
                        <div className="mt-6 sm:mt-8 flex flex-col gap-3 sm:gap-4">
                            <p className="text-gray-400 text-sm">Atau hubungi kami langsung:</p>
                            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                                <motion.a
                                    href="https://wa.me/6287744013060"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="w-full sm:w-auto"
                                >
                                    <Button color="success" size="lg" className="font-semibold w-full">
                                        📱 WhatsApp 1
                                    </Button>
                                </motion.a>
                                <motion.a
                                    href="https://wa.me/6287744013060"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="w-full sm:w-auto"
                                >
                                    <Button color="success" variant="bordered" size="lg" className="font-semibold text-white border-white/30 w-full">
                                        📱 WhatsApp 2
                                    </Button>
                                </motion.a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Side - Robot Animation */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="hidden lg:block"
                    >
                        <div className="relative h-[700px] scale-90">
                            <WavingRobot />

                            {/* Floating Cards */}
                            <motion.div
                                className="absolute top-20 -left-10 bg-blue-500/20 backdrop-blur-md rounded-2xl p-4 border border-blue-400/30"
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 3, repeat: Infinity }}
                            >
                                <p className="text-sm font-semibold">✅ Fast Response</p>
                            </motion.div>

                            <motion.div
                                className="absolute top-40 -right-10 bg-purple-500/20 backdrop-blur-md rounded-2xl p-4 border border-purple-400/30"
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                            >
                                <p className="text-sm font-semibold">💎 Premium Quality</p>
                            </motion.div>

                            <motion.div
                                className="absolute bottom-20 left-10 bg-pink-500/20 backdrop-blur-md rounded-2xl p-4 border border-pink-400/30"
                                animate={{ y: [0, -15, 0] }}
                                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                            >
                                <p className="text-sm font-semibold">🚀 Quick Delivery</p>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </main>
    );
}
