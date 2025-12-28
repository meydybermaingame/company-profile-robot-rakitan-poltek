"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@nextui-org/button";
import { Input } from "@nextui-org/input";
import { Card, CardBody, CardHeader } from "@nextui-org/card";
import GridMotion from "@/components/GridMotion";
import { useRouter } from "next/navigation";

export default function AdminSignInPage() {
    const router = useRouter();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);

        // Simple authentication check
        if (username === "20232004" && password === "20232004") {
            // Store auth token in localStorage
            localStorage.setItem("adminAuth", "authenticated");

            // Show success message
            setTimeout(() => {
                // Open admin dashboard in new tab
                window.open("/adminrobotrakitan/dashboard", "_blank");
                setIsLoading(false);

                // Reset form
                setUsername("");
                setPassword("");
            }, 500);
        } else {
            setError("Username atau password salah!");
            setIsLoading(false);
        }
    };

    return (
        <main className="relative min-h-screen overflow-hidden bg-transparent flex items-center justify-center">
            {/* GridMotion Background */}
            <div className="fixed inset-0 z-0 w-full h-full overflow-hidden pointer-events-none">
                <GridMotion items={[
                    'Admin',
                    '🔐',
                    'Security',
                    '👤',
                    'Login',
                    '🛡️',
                    'Access',
                    '🔑',
                    'Control',
                    '⚙️',
                ]} />
            </div>

            {/* Content */}
            <div className="relative z-10 w-full max-w-md px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <Card className="bg-white/10 backdrop-blur-md border border-white/20">
                        <CardHeader className="flex flex-col gap-3 pb-0 pt-8">
                            <motion.div
                                animate={{
                                    rotate: [0, 10, -10, 10, 0],
                                }}
                                transition={{
                                    duration: 0.5,
                                    repeat: Infinity,
                                    repeatDelay: 3,
                                }}
                            >
                                <span className="text-6xl">🔐</span>
                            </motion.div>
                            <h1 className="text-3xl font-bold text-white text-center">
                                Admin Sign In
                            </h1>
                            <p className="text-gray-300 text-center">
                                Masukkan kredensial admin untuk melanjutkan
                            </p>
                        </CardHeader>

                        <CardBody className="p-8">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <Input
                                    label="Username"
                                    placeholder="Masukkan username"
                                    type="text"
                                    variant="bordered"
                                    size="lg"
                                    classNames={{
                                        input: "text-white",
                                        label: "text-gray-300",
                                        inputWrapper: "border-white/20 hover:border-white/40",
                                    }}
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    isRequired
                                    startContent={
                                        <span className="text-gray-400">👤</span>
                                    }
                                />

                                <Input
                                    label="Password"
                                    placeholder="Masukkan password"
                                    type="password"
                                    variant="bordered"
                                    size="lg"
                                    classNames={{
                                        input: "text-white",
                                        label: "text-gray-300",
                                        inputWrapper: "border-white/20 hover:border-white/40",
                                    }}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    isRequired
                                    startContent={
                                        <span className="text-gray-400">🔑</span>
                                    }
                                />

                                {error && (
                                    <motion.div
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="p-3 rounded-lg bg-red-500/20 border border-red-500/50 text-red-300 text-sm"
                                    >
                                        ❌ {error}
                                    </motion.div>
                                )}

                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <Button
                                        type="submit"
                                        size="lg"
                                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold"
                                        isLoading={isLoading}
                                    >
                                        {isLoading ? "Memverifikasi..." : "Sign In"}
                                    </Button>
                                </motion.div>
                            </form>

                            <div className="mt-6 text-center">
                                <a
                                    href="/"
                                    className="text-blue-400 hover:text-blue-300 text-sm transition-colors"
                                >
                                    ← Kembali ke Beranda
                                </a>
                            </div>
                        </CardBody>
                    </Card>
                </motion.div>
            </div>
        </main>
    );
}
