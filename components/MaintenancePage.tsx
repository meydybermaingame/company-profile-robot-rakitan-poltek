"use client";

import { motion } from "framer-motion";
import { Button } from "@nextui-org/button";
import { Link } from "@nextui-org/link";

export default function MaintenancePage() {
    return (
        <main className="relative min-h-screen overflow-hidden bg-black flex items-center justify-center text-white">
            {/* Background Animation */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-black to-black" />
                <div className="grid grid-cols-12 h-full opacity-20">
                    {Array.from({ length: 100 }).map((_, i) => (
                        <motion.div
                            key={i}
                            className="border-[0.5px] border-white/10"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{
                                duration: Math.random() * 3 + 2,
                                repeat: Infinity,
                                delay: Math.random() * 5,
                            }}
                        />
                    ))}
                </div>
            </div>

            <div className="relative z-10 text-center px-6 max-w-2xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="text-8xl mb-8 inline-block"
                    >
                        ⚙️
                    </motion.div>

                    <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
                        Under Maintenance
                    </h1>

                    <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                        Website kami sedang dalam perbaikan untuk meningkatkan kualitas layanan.
                        Kami akan segera kembali dengan tampilan dan fitur yang lebih baik.
                    </p>

                    <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                        <Button
                            as={Link}
                            href="https://wa.me/628889665831"
                            color="primary"
                            variant="shadow"
                            size="lg"
                            startContent={<span>💬</span>}
                            isExternal
                        >
                            Hubungi via WhatsApp
                        </Button>

                        <Button
                            as={Link}
                            href="mailto:info@robotrakitan.com"
                            variant="bordered"
                            className="text-white border-white/30 hover:bg-white/10"
                            size="lg"
                            startContent={<span>📧</span>}
                        >
                            Kirim Email
                        </Button>
                    </div>

                    <p className="mt-12 text-sm text-gray-600">
                        &copy; {new Date().getFullYear()} Robot Rakitan. All rights reserved.
                    </p>
                </motion.div>
            </div>
        </main>
    );
}
