"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardBody } from "@nextui-org/card";
import { Button } from "@nextui-org/button";
import { Tabs, Tab } from "@nextui-org/tabs";
import { useRouter } from "next/navigation";
import GridMotion from "@/components/GridMotion";
import { BackgroundManager } from "@/components/admin/BackgroundManager";
import { TechnologiesManager } from "@/components/admin/TechnologiesManager";
import { SettingsManager } from "@/components/admin/SettingsManager";
import { getTotalImagesCount } from "@/lib/imageManager";
import { fetchWebsiteSettings } from "@/lib/api";

interface Message {
    id: number;
    name: string;
    email: string;
    phone: string;
    project: string;
    message: string;
    date: string;
}

export default function AdminDashboard() {
    const router = useRouter();
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [stats, setStats] = useState({
        messages: 0,
        images: 0,
        talents: 0, // Placeholder, logic can be added to count talents if needed
        technologies: 0, // Placeholder
        maintenanceMode: false
    });

    useEffect(() => {
        // Check authentication
        const auth = localStorage.getItem("adminAuth");
        if (auth !== "authenticated") {
            router.push("/adminrobotrakitan/signin");
        } else {
            setIsAuthenticated(true);
            loadData();
        }
    }, [router]);

    const loadData = async () => {
        // Load messages
        const savedMessages = localStorage.getItem("customerMessages");
        const parsedMessages = savedMessages ? JSON.parse(savedMessages) : [];
        setMessages(parsedMessages);

        // Load settings
        const settings = await fetchWebsiteSettings();

        // Load stats
        setStats({
            messages: parsedMessages.length,
            images: getTotalImagesCount(),
            talents: 0,
            technologies: 0,
            maintenanceMode: settings?.maintenanceMode || false
        });
    };

    const handleLogout = () => {
        localStorage.removeItem("adminAuth");
        router.push("/");
    };

    const deleteMessage = (id: number) => {
        if (confirm("Apakah Anda yakin ingin menghapus pesan ini?")) {
            const updatedMessages = messages.filter((msg) => msg.id !== id);
            setMessages(updatedMessages);
            localStorage.setItem("customerMessages", JSON.stringify(updatedMessages));
            loadData(); // Update stats
        }
    };

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-black">
                <div className="text-white text-xl">Loading...</div>
            </div>
        );
    }

    return (
        <div className="relative min-h-screen overflow-hidden bg-transparent">
            {/* GridMotion Background */}
            <div className="fixed inset-0 z-0 w-full h-full overflow-hidden pointer-events-none">
                <GridMotion items={[
                    'Admin', 'Dashboard', '⚙️', 'Control', '📊',
                    'Messages', '🖼️', 'Images', '📨', 'Settings',
                ]} />
            </div>

            {/* Header */}
            <header className="relative z-10 bg-black/50 backdrop-blur-lg border-b border-white/10 sticky top-0 z-50">
                <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <span className="text-3xl">⚙️</span>
                        <div>
                            <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
                            <p className="text-sm text-gray-400">Robot Rakitan Control Panel</p>
                        </div>
                    </div>
                    <Button
                        color="danger"
                        variant="flat"
                        onClick={handleLogout}
                        startContent={<span>🚪</span>}
                    >
                        Logout
                    </Button>
                </div>
            </header>

            {/* Main Content */}
            <div className="relative z-10 container mx-auto px-6 py-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <StatsCard
                        icon="📨"
                        title="Total Pesan"
                        value={stats.messages.toString()}
                        color="blue"
                    />
                    <StatsCard
                        icon="🖼️"
                        title="Total Aset"
                        value={stats.images.toString()}
                        color="purple"
                    />
                    <StatsCard
                        icon="⚙️"
                        title="Settings"
                        value={stats.maintenanceMode ? "Maintenance" : "Active"}
                        color={stats.maintenanceMode ? "orange" : "green"}
                    />
                </div>

                {/* Tabs Content */}
                <Card className="bg-black/40 backdrop-blur-md border border-white/10">
                    <CardBody className="p-6">
                        <Tabs
                            aria-label="Admin Options"
                            color="primary"
                            variant="underlined"
                            classNames={{
                                tabList: "gap-6 w-full relative rounded-none p-0 border-b border-divider overflow-x-auto",
                                cursor: "w-full bg-blue-500",
                                tab: "max-w-fit px-0 h-12",
                                tabContent: "group-data-[selected=true]:text-blue-400 text-white",
                            }}
                        >
                            {/* Messages Tab */}
                            <Tab
                                key="messages"
                                title={
                                    <div className="flex items-center gap-2">
                                        <span>📨</span>
                                        <span>Pesan</span>
                                    </div>
                                }
                            >
                                <div className="py-6 space-y-4">
                                    {messages.length === 0 ? (
                                        <div className="text-center py-12 text-gray-400">
                                            Belum ada pesan dari pelanggan
                                        </div>
                                    ) : (
                                        messages.map((msg, index) => (
                                            <motion.div
                                                key={msg.id}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: index * 0.1 }}
                                            >
                                                <Card className="bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
                                                    <CardBody className="p-6">
                                                        <div className="flex justify-between items-start mb-4">
                                                            <div>
                                                                <h3 className="text-lg font-bold text-white mb-1">
                                                                    {msg.name}
                                                                </h3>
                                                                <div className="flex gap-4 text-sm text-gray-400">
                                                                    <span>📧 {msg.email}</span>
                                                                    <span>📱 {msg.phone}</span>
                                                                </div>
                                                            </div>
                                                            <Button
                                                                size="sm"
                                                                color="danger"
                                                                variant="flat"
                                                                onClick={() => deleteMessage(msg.id)}
                                                            >
                                                                🗑️ Hapus
                                                            </Button>
                                                        </div>
                                                        <div className="space-y-2">
                                                            <p className="text-sm text-gray-300">
                                                                <strong className="text-blue-400">Proyek:</strong> {msg.project}
                                                            </p>
                                                            <p className="text-sm text-gray-300">
                                                                <strong className="text-blue-400">Pesan:</strong> {msg.message}
                                                            </p>
                                                            <p className="text-xs text-gray-500 mt-3">
                                                                🕒 {msg.date}
                                                            </p>
                                                        </div>
                                                    </CardBody>
                                                </Card>
                                            </motion.div>
                                        ))
                                    )}
                                </div>
                            </Tab>

                            {/* Background Images Tab */}
                            <Tab
                                key="background"
                                title={
                                    <div className="flex items-center gap-2">
                                        <span>🖼️</span>
                                        <span>Background</span>
                                    </div>
                                }
                            >
                                <div className="py-6">
                                    <BackgroundManager />
                                </div>
                            </Tab>


                            {/* Technologies Tab */}
                            <Tab
                                key="technologies"
                                title={
                                    <div className="flex items-center gap-2">
                                        <span>💻</span>
                                        <span>Technologies</span>
                                    </div>
                                }
                            >
                                <div className="py-6">
                                    <TechnologiesManager />
                                </div>
                            </Tab>

                            {/* Settings Tab */}
                            <Tab
                                key="settings"
                                title={
                                    <div className="flex items-center gap-2">
                                        <span>⚙️</span>
                                        <span>Pengaturan</span>
                                    </div>
                                }
                            >
                                <div className="py-6">
                                    <SettingsManager />
                                </div>
                            </Tab>
                        </Tabs>
                    </CardBody>
                </Card>
            </div>
        </div>
    );
}

// Stats Card Component
function StatsCard({
    icon,
    title,
    value,
    color,
}: {
    icon: string;
    title: string;
    value: string;
    color: "blue" | "green" | "purple" | "orange";
}) {
    const colorClasses = {
        blue: "from-blue-500/20 to-blue-600/20 border-blue-500/30",
        green: "from-green-500/20 to-green-600/20 border-green-500/30",
        purple: "from-purple-500/20 to-purple-600/20 border-purple-500/30",
        orange: "from-orange-500/20 to-orange-600/20 border-orange-500/30",
    };

    return (
        <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
        >
            <Card
                className={`bg-gradient-to-br ${colorClasses[color]} border backdrop-blur-md`}
            >
                <CardBody className="p-6">
                    <div className="flex items-center gap-4">
                        <span className="text-5xl">{icon}</span>
                        <div>
                            <p className="text-sm text-gray-400">{title}</p>
                            <p className="text-3xl font-bold text-white">{value}</p>
                        </div>
                    </div>
                </CardBody>
            </Card>
        </motion.div>
    );
}
